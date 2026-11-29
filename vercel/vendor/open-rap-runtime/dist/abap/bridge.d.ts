/**
 * The bridge between the managed runtime (canonical rows, JavaScript responses) and the
 * transpiled behavior pool (ABAP data objects of the derived types, handler methods).
 */
import { type HandlerRef, type FieldModel } from "@open-rap/model";
import type { User } from "../auth/user.js";
import type { BoEntity, BoModel } from "../rap/bo.js";
import { Responses, type Message, type Row } from "../rap/types.js";
import { type AbapData } from "./convert.js";
/** Imports the transpiled modules (`abap/init.mjs` sets the global `abap` object). */
export declare function loadAbap(abapDir: string, entry?: string): Promise<void>;
export declare const LANGUAGES: Record<string, string>;
/** The one-character ABAP language of a language tag (`en` → `E`, D103). */
export declare function abapLanguage(language: string): string;
/** Sets the system fields the ABAP code reads (sy-uname, sy-datum, sy-uzeit, sy-langu). */
export declare function setSystemFields(user: User, language: string, now?: Date): void;
/** The client of the application (D9, D103): sy-mandt and $session.client. */
export declare const SESSION_CLIENT = "100";
export declare function setSubrc(value: number): void;
export type MessageTexts = Record<string, Record<string, string>>;
/** T100 text with its placeholders (`&1`…`&4`, `&`) replaced. */
export declare function formatT100(texts: MessageTexts, id: string, number: string, vars: string[]): string;
export declare class AbapBridge {
    private readonly bo;
    private readonly texts;
    constructor(bo: BoModel, texts: MessageTexts);
    /** D110: whether the running transaction is on the drafts (the default %is_draft of the rows). */
    draftMode: () => boolean;
    iface(bo: BoEntity): AbapData;
    /** A new data object of a derived type (`tt_e1_keys`…). */
    data(bo: BoEntity, typeName: string): AbapData;
    /** Sets the fields of `row` (all, or the given ones) in an ABAP structure that has them. */
    fillRow(target: AbapData, bo: BoEntity, row: Row, fields?: Iterable<string>): void;
    fillKey(target: AbapData, bo: BoEntity, key: Row): void;
    readRow(source: AbapData, bo: BoEntity, fields?: Iterable<string>): Row;
    readKey(source: AbapData, bo: BoEntity): Row;
    /** Fields flagged in the `%control` component of a row; undefined when the row has none. */
    readControl(source: AbapData, bo: BoEntity): Set<string> | undefined;
    fillControl(target: AbapData, bo: BoEntity, fields: Iterable<string>): void;
    readText(source: AbapData, name: string): string;
    /** The fields of a parameter structure (`%param`) of an abstract entity. */
    readParameter(source: AbapData, fields: FieldModel[]): Row;
    fillParameter(target: AbapData, fields: FieldModel[], values: Row): void;
    /** A table of keys (`tt_eN_keys` or another table with the key fields) from canonical keys. */
    keysTable(bo: BoEntity, keys: Row[], typeName?: string): AbapData;
    /** `ts_failed_early`, `ts_reported_late`… of the BDEF of `bo`. */
    response(bo: BoEntity, kind: "failed" | "reported" | "mapped", late?: boolean): AbapData;
    private entitiesOf;
    /** Reads the ABAP responses of a handler or of an EML statement. */
    readResponses(bo: BoEntity, failed?: AbapData, reported?: AbapData, mapped?: AbapData): Promise<Responses>;
    private failedOperation;
    /** Text and severity of a message object (`%msg`, an ABAP reference). */
    message(ref: AbapData | undefined): Promise<Message | undefined>;
    /** A message object for the ABAP code (`%msg` of the responses the kernel writes). */
    messageObject(message: Message): Promise<AbapData>;
    /** Writes responses into the ABAP response structures of an EML statement (cleared first). */
    writeResponses(bo: BoEntity, responses: Responses, failed?: AbapData, reported?: AbapData, mapped?: AbapData): Promise<void>;
    /** Calls a handler method of a local class of the behavior pool. */
    call(ref: HandlerRef, params: Record<string, AbapData>): Promise<void>;
    t100(id: string, number: string, vars: string[]): string;
    /** The T100 message key of a message object (`if_t100_message~t100key`), if it has one. */
    t100Key(object: AbapData): {
        msgid: string;
        msgno: string;
        attributes: string[];
    } | undefined;
    /** Text of an exception: its T100 message with the attributes named by attr1…attr4. */
    exceptionText(object: AbapData): string;
}
