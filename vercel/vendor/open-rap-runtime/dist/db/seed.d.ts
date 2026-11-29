/**
 * Seed data (decision D42): `db/seed.json` (table → rows) and `db/seed.sql`, written by the
 * compiler from `rapt/seed.json` and `rapt/seed.sql`. They are loaded when every table of the
 * application is empty — its first start — if `SEED=auto` (`rapt dev` sets it).
 */
import { type Model } from "@open-rap/model";
import { type Database } from "./database.js";
/** Loads the seed of the application folder `dir`; returns the number of rows inserted, or undefined when not loaded. */
export declare function applySeed(db: Database, model: Model, dir: string): Promise<number | undefined>;
