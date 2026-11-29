/**
 * CSRF tokens in the SAP Gateway style: a client fetches a token with `X-CSRF-Token: Fetch` on a
 * GET or HEAD request, and sends it back on modifying requests. Only requests authenticated by a
 * session cookie need it: bearer tokens and the development mode carry no ambient credentials.
 */
import type { User } from "../auth/user.js";
export declare class CsrfTokens {
    private readonly secret;
    constructor(secret?: string);
    token(user: User, session?: string): string;
    valid(user: User, token: string | undefined, session?: string): boolean;
    required(user: User, method: string): boolean;
}
