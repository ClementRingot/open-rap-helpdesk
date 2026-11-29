/**
 * Serves the generated UI: the application (`ui/` of the generated folder) at `/ui/`, and the
 * OpenUI5 resources at `/resources/` (npm packages of OpenUI5, see resources.ts).
 */
import type { FastifyInstance } from "fastify";
export interface UiOptions {
    /** The `ui/` folder of the generated application. */
    dir: string;
    /** A folder whose node_modules hold the OpenUI5 packages (default: the parent of `dir`). */
    resourcesFrom?: string;
    /** Where `/` leads (default: the application, `/ui/index.html`). */
    home?: string;
}
export declare function registerUi(app: FastifyInstance, options: UiOptions): Promise<void>;
