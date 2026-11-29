/**
 * The EML kernel: JavaScript implementation of the static methods of the clean-room class
 * ZRAP_EML, which the rewrite pass calls for every EML statement of the behavior pools
 * (decision D2). The methods run in the LUW of the handler that executes the statement.
 */
import type { RapRuntime } from "./runtime.js";
export declare function installKernel(runtime: RapRuntime): void;
