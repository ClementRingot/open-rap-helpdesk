/**
 * The development launchpad of `rapt dev` (decision D49): at `/`, a launchpad with the application
 * and the development tools (documentation, $metadata, MCP tools), served by the application
 * itself. Its configuration is `home/launchpad.json` of the development build; `/launchpad/config`
 * gives the application and the documentation app the shell bar of the launchpad.
 */
import type { FastifyInstance } from "fastify";
import type { LaunchpadModel } from "@open-rap/model";
import type { Authenticator } from "../auth/auth.js";
export declare function registerDevLaunchpad(app: FastifyInstance, options: {
    dir: string;
    config: LaunchpadModel;
    authenticator: Authenticator;
}): void;
