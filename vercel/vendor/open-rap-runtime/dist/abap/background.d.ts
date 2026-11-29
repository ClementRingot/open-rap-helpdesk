/**
 * Background processing (bgPF, decision D41): cl_bgmc_process_factory saves a process in the LUW
 * of the request (table rapt_background_process, state NEW); once that LUW is committed, the
 * operation runs in a LUW of its own, as the same user, after the request. A controlled operation
 * (if_bgmc_op_single) writes the database after cl_abap_tx=>save( ) and its EML changes are saved
 * at its end; an uncontrolled one (if_bgmc_op_single_tx_uncontr) writes when it wants and saves
 * its EML changes with COMMIT ENTITIES. The process then ends SUCCESSFUL or ERRONEOUS.
 *
 * The operation object stays in memory: a process that has not run when the application stops
 * is not run again (see KNOWN_GAPS.md).
 */
import type { RapRuntime } from "../rap/runtime.js";
import { type AbapData } from "./convert.js";
export declare function installBackground(kernel: AbapData, runtime: RapRuntime): void;
