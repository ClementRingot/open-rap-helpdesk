/**
 * E-mails (cl_bcs_mail_message, decision D41): send( ) composes the mail (MIME, attachments) and
 * keeps it in the table rapt_mail of the LUW (state WAITING); once the LUW is committed, the mail
 * is sent through the SMTP server of MAIL_SMTP_URL (SENT, or ERROR with the reason). Without
 * MAIL_SMTP_URL the mail stays in rapt_mail (STORED), to be read in development. A rolled back
 * LUW sends nothing.
 */
import type { RapRuntime } from "../rap/runtime.js";
import { type AbapData } from "./convert.js";
export declare function installMail(kernel: AbapData, runtime: RapRuntime): void;
