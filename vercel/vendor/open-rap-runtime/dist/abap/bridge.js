/**
 * The bridge between the managed runtime (canonical rows, JavaScript responses) and the
 * transpiled behavior pool (ABAP data objects of the derived types, handler methods).
 */
import { pathToFileURL } from "node:url";
import path from "node:path";
import { abapName } from "@open-rap/model";
import { FAIL_CAUSES, Responses } from "../rap/types.js";
import { abapGlobal, abapString, appendRow, component, getAbapValue, isFlagOn, rowsOf, setAbapValue, setFlag } from "./convert.js";
/** Imports the transpiled modules (`abap/init.mjs` sets the global `abap` object). */
export async function loadAbap(abapDir, entry = "init.mjs") {
    await import(pathToFileURL(path.resolve(abapDir, entry)).href);
    abapGlobal();
}
export const LANGUAGES = { en: "E", de: "D", fr: "F", es: "S", it: "I", pt: "P", nl: "N", ja: "J", zh: "1", ru: "R", pl: "L", cs: "C", da: "K", fi: "U", sv: "V", tr: "T", ko: "3" };
/** The one-character ABAP language of a language tag (`en` → `E`, D103). */
export function abapLanguage(language) {
    return LANGUAGES[language.slice(0, 2).toLowerCase()] ?? "E";
}
/** Sets the system fields the ABAP code reads (sy-uname, sy-datum, sy-uzeit, sy-langu). */
export function setSystemFields(user, language, now = new Date()) {
    const sy = abapGlobal().builtin.sy.get();
    sy.uname.set(user.abapName);
    const iso = now.toISOString();
    sy.datum.set(iso.slice(0, 10).replace(/-/g, ""));
    sy.uzeit.set(iso.slice(11, 19).replace(/:/g, ""));
    sy.langu.set(LANGUAGES[language.slice(0, 2).toLowerCase()] ?? "E");
    // D103: one client, the one of $session.client; the user time zone is UTC (D40)
    sy.mandt.set(SESSION_CLIENT);
    sy.zonlo.set("UTC");
    sy.datlo.set(iso.slice(0, 10).replace(/-/g, ""));
    sy.timlo.set(iso.slice(11, 19).replace(/:/g, ""));
}
/** The client of the application (D9, D103): sy-mandt and $session.client. */
export const SESSION_CLIENT = "100";
export function setSubrc(value) {
    abapGlobal().builtin.sy.get().subrc.set(value);
}
/** T100 text with its placeholders (`&1`…`&4`, `&`) replaced. */
export function formatT100(texts, id, number, vars) {
    const text = texts[id.toUpperCase()]?.[number.padStart(3, "0")];
    if (text === undefined) {
        return `${id} ${number}${vars.some((v) => v !== "") ? ` ${vars.join(" ")}`.trimEnd() : ""}`;
    }
    let next = 0;
    return text.replace(/&(\d)|&/g, (_match, n) => {
        const value = n === undefined ? vars[next++] : vars[Number(n) - 1];
        return value ?? "";
    });
}
export class AbapBridge {
    bo;
    texts;
    constructor(bo, texts) {
        this.bo = bo;
        this.texts = texts;
    }
    /** D110: whether the running transaction is on the drafts (the default %is_draft of the rows). */
    draftMode = () => false;
    iface(bo) {
        const iface = abapGlobal().Classes[bo.iface];
        if (iface === undefined) {
            throw new Error(`derived types ${bo.iface} not loaded`);
        }
        return iface;
    }
    /** A new data object of a derived type (`tt_e1_keys`…). */
    data(bo, typeName) {
        const type = this.iface(bo)[typeName];
        if (type === undefined) {
            throw new Error(`derived type ${bo.iface}=>${typeName} not found`);
        }
        return type.clone();
    }
    // -------------------------------------------------------------------------------------------
    // rows
    /** Sets the fields of `row` (all, or the given ones) in an ABAP structure that has them. */
    fillRow(target, bo, row, fields) {
        const names = fields === undefined ? bo.fields.map((f) => f.name) : [...fields];
        for (const name of names) {
            const field = this.bo.field(bo, name);
            const data = field === undefined ? undefined : component(target, field.name);
            if (field !== undefined && data !== undefined && name in row) {
                setAbapValue(data, field.type, row[field.name]);
            }
        }
        // D110: the draft indicator of a draft BO: the instance's own, else the kind of the transaction
        const isDraft = component(target, "%is_draft");
        if (isDraft !== undefined) {
            const own = row["%is_draft"];
            isDraft.set((typeof own === "boolean" ? own : this.draftMode()) ? "01" : "00");
        }
    }
    fillKey(target, bo, key) {
        this.fillRow(target, bo, key, bo.keys.map((k) => k.name));
        // D109: the preliminary identifier of an instance created with late numbering
        const pid = key["%pid"];
        if (typeof pid === "string") {
            component(target, "%pid")?.set(pid);
        }
    }
    readRow(source, bo, fields) {
        const row = {};
        // D110: the draft indicator given by the handler (%is_draft, or in %tky)
        const isDraft = component(source, "%is_draft");
        if (isDraft !== undefined) {
            row["%is_draft"] = isFlagOn(isDraft);
        }
        const list = fields === undefined ? bo.fields : [...fields].map((n) => this.bo.field(bo, n)).filter((f) => f !== undefined);
        for (const field of list) {
            const data = component(source, field.name);
            if (data !== undefined) {
                row[field.name] = getAbapValue(data, field.type);
            }
        }
        return row;
    }
    readKey(source, bo) {
        const key = this.readRow(source, bo, bo.keys.map((k) => k.name));
        // D109: %pid, which identifies an instance created with late numbering before its final key
        if (bo.behavior.lateNumbering !== undefined) {
            const pid = String(component(source, "%pid")?.get() ?? "");
            if (pid !== "" && !/^0+$/.test(pid))
                key["%pid"] = pid;
        }
        return key;
    }
    /** Fields flagged in the `%control` component of a row; undefined when the row has none. */
    readControl(source, bo) {
        const control = component(source, "%control");
        if (control === undefined) {
            return undefined;
        }
        const fields = new Set();
        for (const field of bo.fields) {
            if (isFlagOn(component(control, field.name))) {
                fields.add(field.name);
            }
        }
        return fields;
    }
    fillControl(target, bo, fields) {
        const control = component(target, "%control");
        if (control === undefined) {
            return;
        }
        for (const name of fields) {
            setFlag(component(control, name), true);
        }
    }
    readText(source, name) {
        return abapString(component(source, name));
    }
    /** The fields of a parameter structure (`%param`) of an abstract entity. */
    readParameter(source, fields) {
        const param = component(source, "%param");
        const row = {};
        if (param === undefined) {
            return row;
        }
        for (const field of fields) {
            const data = component(param, field.name);
            if (data !== undefined) {
                row[field.name] = getAbapValue(data, field.type);
            }
        }
        return row;
    }
    fillParameter(target, fields, values) {
        const param = component(target, "%param");
        if (param === undefined) {
            return;
        }
        for (const field of fields) {
            const data = component(param, field.name);
            if (data !== undefined && field.name in values) {
                setAbapValue(data, field.type, values[field.name]);
            }
        }
    }
    /** A table of keys (`tt_eN_keys` or another table with the key fields) from canonical keys. */
    keysTable(bo, keys, typeName = `tt_e${bo.index}_keys`) {
        const table = this.data(bo, typeName);
        for (const key of keys) {
            appendRow(table, (row) => this.fillKey(row, bo, key));
        }
        return table;
    }
    // -------------------------------------------------------------------------------------------
    // responses
    /** `ts_failed_early`, `ts_reported_late`… of the BDEF of `bo`. */
    response(bo, kind, late = false) {
        return this.data(bo, `ts_${kind}_${late ? "late" : "early"}`);
    }
    entitiesOf(bo) {
        return this.bo.entities.filter((e) => e.bdef === bo.bdef);
    }
    /** Reads the ABAP responses of a handler or of an EML statement. */
    async readResponses(bo, failed, reported, mapped) {
        const responses = new Responses();
        for (const entity of this.entitiesOf(bo)) {
            const alias = abapName(entity.behavior.alias);
            for (const row of rowsOf(failed === undefined ? undefined : component(failed, alias))) {
                const fail = component(row, "%fail");
                const cause = FAIL_CAUSES[parseInt(String(fail === undefined ? "0" : component(fail, "cause")?.get() ?? "0"), 16)] ?? "unspecific";
                const entry = { entity: entity.entity.name, key: this.readKey(row, entity), cause };
                const cid = this.readText(row, "%cid");
                if (cid !== "") {
                    entry.cid = cid;
                }
                const operation = this.failedOperation(row, entity);
                if (operation !== undefined) {
                    entry.operation = operation;
                }
                responses.failed.push(entry);
            }
            for (const row of rowsOf(reported === undefined ? undefined : component(reported, alias))) {
                const message = await this.message(component(row, "%msg"));
                if (message === undefined) {
                    // a state area without message invalidates the state messages of the area (D81)
                    const area = this.readText(row, "%state_area");
                    if (area !== "") {
                        responses.invalidated.push({ entity: entity.entity.name, key: this.readKey(row, entity), stateArea: area });
                    }
                    continue;
                }
                const elements = [];
                const element = component(row, "%element");
                if (element !== undefined) {
                    for (const name of Object.keys(element.get())) {
                        if (isFlagOn(component(element, name))) {
                            elements.push(entity.fields.find((f) => abapName(f.name) === name)?.name ?? entity.associations.find((a) => abapName(a.name) === name)?.name ?? name);
                        }
                    }
                }
                const key = this.readKey(row, entity);
                const hasKey = Object.values(key).some((v) => v !== null && v !== "" && v !== false && !/^0+$/.test(String(v)));
                const entry = { entity: entity.entity.name, message, elements, global: isFlagOn(component(row, "%global")) };
                if (hasKey) {
                    entry.key = key;
                }
                const cid = this.readText(row, "%cid");
                if (cid !== "") {
                    entry.cid = cid;
                }
                const stateArea = this.readText(row, "%state_area");
                if (stateArea !== "") {
                    entry.stateArea = stateArea;
                }
                responses.reported.push(entry);
            }
            for (const row of rowsOf(mapped === undefined ? undefined : component(mapped, alias))) {
                responses.mapped.push({ entity: entity.entity.name, cid: this.readText(row, "%cid"), key: this.readKey(row, entity) });
            }
        }
        for (const ref of rowsOf(reported === undefined ? undefined : component(reported, "%other"))) {
            const message = await this.message(ref);
            if (message !== undefined) {
                responses.reported.push({ message, elements: [], global: true });
            }
        }
        return responses;
    }
    failedOperation(row, bo) {
        for (const kind of ["create", "update", "delete"]) {
            if (isFlagOn(component(row, `%${kind}`))) {
                return { kind };
            }
        }
        const action = component(row, "%action");
        for (const a of bo.behavior.actions) {
            if (action !== undefined && isFlagOn(component(action, a.name))) {
                return { kind: "action", name: a.name };
            }
        }
        const assoc = component(row, "%assoc");
        for (const a of bo.associations) {
            if (assoc !== undefined && isFlagOn(component(assoc, a.name))) {
                return { kind: "association", name: a.name };
            }
        }
        return undefined;
    }
    /** Text and severity of a message object (`%msg`, an ABAP reference). */
    async message(ref) {
        const object = ref?.get?.();
        if (object === undefined || object === null) {
            return undefined;
        }
        const severity = (abapString(object["if_abap_behv_message$m_severity"]) || "E");
        let text = "";
        for (const method of ["if_message$get_text", "if_abap_behv_message$get_text", "get_text"]) {
            if (typeof object[method] === "function") {
                text = abapString(await object[method]({}));
                break;
            }
        }
        const message = { severity, text };
        const key = this.t100Key(object);
        if (key !== undefined) {
            message.msgid = key.msgid;
            message.msgno = key.msgno;
        }
        return message;
    }
    /** A message object for the ABAP code (`%msg` of the responses the kernel writes). */
    async messageObject(message) {
        const abap = abapGlobal();
        const MessageClass = abap.Classes["ZRAP_CL_MESSAGE"];
        const object = await new MessageClass().constructor_({
            severity: new abap.types.Character(1).set(message.severity),
            text: new abap.types.String().set(message.text),
        });
        const ref = new abap.types.ABAPObject();
        ref.set(object);
        return ref;
    }
    /** Writes responses into the ABAP response structures of an EML statement (cleared first). */
    async writeResponses(bo, responses, failed, reported, mapped) {
        failed?.clear();
        reported?.clear();
        mapped?.clear();
        const entities = this.entitiesOf(bo);
        const entityOf = (name) => entities.find((e) => e.entity.name === name);
        for (const entry of responses.failed) {
            const entity = entityOf(entry.entity);
            const table = entity === undefined || failed === undefined ? undefined : component(failed, abapName(entity.behavior.alias));
            if (entity === undefined || table === undefined) {
                continue;
            }
            appendRow(table, (row) => {
                if (entry.key !== undefined) {
                    this.fillKey(row, entity, entry.key);
                }
                component(row, "%cid")?.set(entry.cid ?? "");
                const fail = component(row, "%fail");
                component(fail, "cause")?.set(`0${FAIL_CAUSES.indexOf(entry.cause)}`);
                const operation = entry.operation;
                if (operation?.kind === "create" || operation?.kind === "update" || operation?.kind === "delete") {
                    setFlag(component(row, `%${operation.kind}`), true);
                }
                else if (operation?.kind === "action") {
                    const action = component(row, "%action");
                    setFlag(action === undefined ? undefined : component(action, operation.name), true);
                }
                else if (operation?.kind === "association") {
                    const assoc = component(row, "%assoc");
                    setFlag(assoc === undefined ? undefined : component(assoc, operation.name), true);
                }
            });
        }
        for (const entry of responses.reported) {
            const entity = entityOf(entry.entity);
            const msg = await this.messageObject(entry.message);
            if (entity === undefined) {
                const other = reported === undefined ? undefined : component(reported, "%other");
                if (other !== undefined) {
                    other.append(msg);
                }
                continue;
            }
            const table = reported === undefined ? undefined : component(reported, abapName(entity.behavior.alias));
            if (table === undefined) {
                continue;
            }
            appendRow(table, (row) => {
                if (entry.key !== undefined) {
                    this.fillKey(row, entity, entry.key);
                }
                component(row, "%cid")?.set(entry.cid ?? "");
                component(row, "%msg")?.set(msg);
                const element = component(row, "%element");
                for (const name of entry.elements) {
                    setFlag(element === undefined ? undefined : component(element, name), true);
                }
                setFlag(component(row, "%global"), entry.global);
            });
        }
        for (const entry of responses.mapped) {
            const entity = entityOf(entry.entity);
            const table = entity === undefined || mapped === undefined ? undefined : component(mapped, abapName(entity.behavior.alias));
            if (entity === undefined || table === undefined) {
                continue;
            }
            appendRow(table, (row) => {
                this.fillKey(row, entity, entry.key);
                component(row, "%cid")?.set(entry.cid);
            });
        }
    }
    // -------------------------------------------------------------------------------------------
    // handlers
    /** Calls a handler method of a local class of the behavior pool. */
    async call(ref, params) {
        const Class = abapGlobal().Classes[ref.classKey];
        if (Class === undefined) {
            throw new Error(`handler class ${ref.classKey} is not loaded`);
        }
        const instance = await new Class().constructor_();
        const friends = instance.FRIENDS_ACCESS_INSTANCE;
        const method = friends?.[ref.method] ?? (typeof instance[ref.method] === "function" ? instance[ref.method].bind(instance) : undefined);
        if (method === undefined) {
            throw new Error(`handler method ${ref.className}->${ref.method} not found`);
        }
        await method(params);
    }
    t100(id, number, vars) {
        return formatT100(this.texts, id, number, vars);
    }
    /** The T100 message key of a message object (`if_t100_message~t100key`), if it has one. */
    t100Key(object) {
        const key = object?.["if_t100_message$t100key"];
        if (key === undefined) {
            return undefined;
        }
        const msgid = abapString(component(key, "msgid"));
        if (msgid === "") {
            return undefined;
        }
        return { msgid, msgno: abapString(component(key, "msgno")), attributes: [1, 2, 3, 4].map((n) => abapString(component(key, `attr${n}`))) };
    }
    /** Text of an exception: its T100 message with the attributes named by attr1…attr4. */
    exceptionText(object) {
        // the exceptions of the framework that carry a text of their own (HTTP, OData client proxy)
        const own = object?.zrap_text === undefined ? "" : abapString(object.zrap_text);
        if (own !== "") {
            return own;
        }
        const key = this.t100Key(object);
        if (key === undefined) {
            return "An exception was raised";
        }
        const vars = key.attributes.map((name) => {
            if (name === "") {
                return "";
            }
            const attribute = object[name.toLowerCase().replace(/~/g, "$")];
            return attribute === undefined ? name : abapString(attribute);
        });
        return this.t100(key.msgid, key.msgno, vars);
    }
}
//# sourceMappingURL=bridge.js.map