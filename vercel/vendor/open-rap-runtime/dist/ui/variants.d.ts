/**
 * The views (variants) of the list reports, saved per user (`$variants` of the service): the
 * filters, the visible filters and columns, the sort order. Kept in `rapt_ui_variant`, created at
 * the first use (it is not part of the schema of the business objects).
 */
import type { Database } from "../db/database.js";
export interface VariantData {
    defaultKey?: string;
    items: Array<{
        key: string;
        title: string;
        favorite?: boolean;
        content: unknown;
    }>;
}
export declare class UiVariants {
    private readonly db;
    private ready;
    constructor(db: () => Database);
    private table;
    read(user: string, page: string): Promise<VariantData>;
    write(user: string, page: string, body: string): Promise<void>;
}
export declare class VariantError extends Error {
}
