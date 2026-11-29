/**
 * The launchpad of applications (decision D37), the counterpart of the SAP Fiori launchpad built
 * with OpenUI5: one origin for the browser, one login, and tiles assigned to roles.
 *
 * - `/` and `/ui/`: the launchpad (ShellBar, groups of tiles, dynamic tiles with a `$count`);
 * - `/launchpad/config`: the tiles the user sees (roles of the identity provider), the user;
 * - `/go/<SemanticObject>-<action>`: navigation by intent to the application of a tile;
 * - `/apps/<id>/…`: the UI of an application, forwarded to it; its services keep their paths;
 * - `/auth/…`: the login (OIDC, authorization code with PKCE) whose session the applications read
 *   (same `SESSION_SECRET`): a single sign-on, as the session of the front-end server of SAP.
 *
 * Configuration by the environment, as an application (server.ts): `PORT` (8090), `HOST`,
 * `PUBLIC_URL`, `LOG_LEVEL`, `AUTH_MODE`, `DEV_USER`, `DEV_ROLES`, `OIDC_*`, `SESSION_SECRET`, and
 * `APP_<ID>_URL` for the internal URL of each application.
 */
import { type FastifyInstance, type FastifyServerOptions } from "fastify";
import { type LaunchpadModel, type LaunchpadTile } from "@open-rap/model";
import { type AuthOptions } from "../auth/auth.js";
import { type User } from "../auth/user.js";
import { type UiOptions } from "../ui/plugin.js";
export interface LaunchpadOptions {
    config: LaunchpadModel;
    auth?: AuthOptions;
    /** The `ui/` folder of the generated launchpad and the OpenUI5 resources. */
    ui?: UiOptions;
    /** Internal URLs of the applications, replacing those of the configuration (`APP_<ID>_URL`). */
    appUrls?: Record<string, string>;
    logger?: FastifyServerOptions["logger"];
    /** Timeout of a request forwarded to an application (ms, default 120 s). */
    timeout?: number;
}
/** The tiles of the launchpad for a user, as `/launchpad/config` answers them. */
export interface LaunchpadView {
    title: string;
    /** The home page and the mark of the launchpad, for the shell bar of the applications. */
    home: string;
    logo: string;
    user: {
        id: string;
        name: string;
        initials: string;
    };
    /** The logout of the launchpad (OIDC sessions). */
    logout?: string;
    groups: ViewGroup[];
    /** The spaces and pages of the user (D48): one space of one page when launchpad.json has groups only. */
    spaces: Array<{
        id: string;
        title: string;
        pages: Array<{
            id: string;
            title: string;
            groups: ViewGroup[];
        }>;
    }>;
}
type ViewGroup = {
    title: string;
    tiles: Array<Omit<LaunchpadTile, "roles" | "app">>;
};
/** The tiles a user sees; the groups without such a tile are left out. */
export declare function launchpadView(config: LaunchpadModel, user: User, logout: string | undefined): LaunchpadView;
export declare function createLaunchpad(options: LaunchpadOptions): Promise<FastifyInstance>;
export interface StartLaunchpadOptions {
    /** The generated launchpad folder (launchpad/config.json, ui/). */
    dir: string;
    env?: Record<string, string | undefined>;
    listen?: boolean;
}
export interface RunningLaunchpad {
    app: FastifyInstance;
    url: string;
    close(): Promise<void>;
}
/** Start-up of a generated launchpad (`node server.mjs`), configured by the environment. */
export declare function startLaunchpad(options: StartLaunchpadOptions): Promise<RunningLaunchpad>;
export {};
