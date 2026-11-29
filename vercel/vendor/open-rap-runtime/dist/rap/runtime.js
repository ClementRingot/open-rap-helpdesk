/**
 * The managed RAP runtime of a generated application: the transpiled behavior pools, the EML
 * kernel and the LUWs.
 *
 * ABAP runs one LUW at a time (decision D11: the runtime of @abaplint/runtime has a global state,
 * sy-* and static attributes); the calls made by a LUW's own handlers are re-entrant because they
 * run inside it (AsyncLocalStorage carries the LUW).
 */
import { AsyncLocalStorage } from "node:async_hooks";
import { sql } from "kysely";
import { ABAP_SQL_SCHEMA } from "@open-rap/model";
import { AbapBridge, abapLanguage, loadAbap, setSystemFields } from "../abap/bridge.js";
import { abapGlobal } from "../abap/convert.js";
import { AbapSqlClient } from "../abap/sql.js";
import { Authorizations } from "../auth/authorizations.js";
import { BoModel } from "./bo.js";
import { installKernel } from "./kernel.js";
import { Transaction } from "./transaction.js";
import { Responses } from "./types.js";
export class RapRuntime {
    model;
    bo;
    bridge;
    /** The authorizations of the users: AUTHORITY-CHECK (D34); the roles of the model by default. */
    authorizations;
    storage = new AsyncLocalStorage();
    tail = Promise.resolve();
    lastMicros = 0n;
    /** Reads the instances of custom entities (D43), set by the OData reads of the application. */
    customRead;
    /** Work started after commits that has not ended yet (see idle). */
    pending = new Set();
    constructor(model) {
        this.model = model;
        this.bo = new BoModel(model);
        this.bridge = new AbapBridge(this.bo, model.messageClasses);
        // D110: %is_draft of the rows given to the handlers, by the kind of the running transaction
        this.bridge.draftMode = () => this.storage.getStore()?.tx.draft === true;
        this.authorizations = new Authorizations(model.authorizations);
    }
    /**
     * Loads the transpiled behavior pools of the model (`abap/` folder), installs the kernel and the
     * database of the ABAP SQL (decision D26) and the texts of the message classes (MESSAGE … INTO).
     */
    static async load(model, abapDir) {
        await loadAbap(abapDir, model.abap?.modules[0] ?? "init.mjs");
        const runtime = new RapRuntime(model);
        installKernel(runtime);
        const abap = abapGlobal();
        abap.dbo.schemaPrefix = ABAP_SQL_SCHEMA;
        abap.context.databaseConnections["DEFAULT"] = new AbapSqlClient(() => {
            const context = runtime.storage.getStore();
            if (context === undefined) {
                throw new Error("ABAP SQL outside of a RAP transaction");
            }
            return { db: context.tx.db, writable: context.tx.inSaver };
        });
        abap.MSAG = model.messageClasses;
        return runtime;
    }
    /** Whether the caller runs in a LUW (ABAP code, the RAP runtime). */
    inLuw() {
        return this.storage.getStore() !== undefined;
    }
    /** The LUW of the running ABAP code. */
    context() {
        const context = this.storage.getStore();
        if (context === undefined) {
            throw new Error("EML outside of a RAP transaction");
        }
        return context;
    }
    /** Time stamps of the administrative fields: ISO UTC with microseconds, strictly increasing. */
    now() {
        let micros = BigInt(Date.now()) * 1000n;
        if (micros <= this.lastMicros) {
            micros = this.lastMicros + 1n;
        }
        this.lastMicros = micros;
        const iso = new Date(Number(micros / 1000n)).toISOString();
        return `${iso.slice(0, 23)}${String(micros % 1000n).padStart(3, "0")}Z`;
    }
    /**
     * Runs `fn` in a new LUW: one database transaction (committed when `fn` returns, rolled back when
     * it throws), ABAP serialized with the other LUWs. After the commit, the work the LUW registered
     * (background processes, mails) starts, each in its own LUW.
     */
    async transaction(db, user, language, fn, options = {}) {
        const afterCommit = [];
        const run = async () => db.transaction().execute(async (trx) => {
            const services = { bo: this.bo, bridge: this.bridge, now: () => this.now() };
            if (this.customRead !== undefined) {
                services.customRead = this.customRead;
            }
            // D103: the user and the language of the LUW for the views that read $session
            await sql `SELECT set_config('rapt.user', ${user.abapName}, true), set_config('rapt.language', ${abapLanguage(language)}, true)`.execute(trx);
            const tx = new Transaction(services, trx, user);
            if (options.background !== undefined && !options.background.controlled) {
                // a transactionally uncontrolled operation may write the database at any time
                tx.inSaver = true;
            }
            const context = { tx, user, language, statements: [], afterCommit, ...(options.background === undefined ? {} : { background: options.background }) };
            return this.storage.run(context, async () => {
                setSystemFields(user, language);
                return fn(tx);
            });
        });
        const result = this.tail.then(run, run);
        this.tail = result.catch(() => undefined);
        const value = await result;
        for (const work of afterCommit) {
            this.start(() => work({ db, user, language }));
        }
        return value;
    }
    /**
     * A transaction of its own on the database connection of the running LUW, with an empty buffer
     * (D81): the logic of the BO runs on a draft held in that buffer; it never saves. The handlers
     * it calls see it through the context of the LUW.
     */
    async shadow(db, user, fn) {
        const current = this.context();
        const services = { bo: this.bo, bridge: this.bridge, now: () => this.now() };
        if (this.customRead !== undefined) {
            services.customRead = this.customRead;
        }
        const tx = new Transaction(services, db, user);
        tx.draft = true;
        return this.storage.run({ ...current, tx }, () => fn(tx));
    }
    /** Starts work after the current request (its failure is the work's own business). */
    start(work) {
        const promise = new Promise((resolve) => setImmediate(resolve))
            .then(work)
            .catch((error) => {
            process.stderr.write(`open-rap-runtime: background work failed: ${error.stack ?? String(error)}\n`);
        })
            .finally(() => this.pending.delete(promise));
        this.pending.add(promise);
    }
    /** Resolves when the work started after commits has ended (tests, shutdown). */
    async idle() {
        while (this.pending.size > 0) {
            await Promise.all([...this.pending]);
        }
    }
}
//# sourceMappingURL=runtime.js.map