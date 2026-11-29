/**
 * The authentication of a generated application or launchpad, from its environment: the
 * development user (`AUTH_MODE=none`) or OIDC (bearer tokens, and browser sessions when
 * `OIDC_CLIENT_ID` is set). See server.ts for the variables.
 */
import type { AuthOptions } from "./auth.js";
export declare function authFromEnvironment(env: Record<string, string | undefined>, publicUrl: string, attributeClaims: string[]): AuthOptions;
