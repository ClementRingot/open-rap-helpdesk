/**
 * The environment of the cloud platform (decision D50). On Cloud Foundry (SAP BTP), the platform
 * gives the URL of the application (`VCAP_APPLICATION`) and the credentials of the bound services
 * (`VCAP_SERVICES`): a PostgreSQL service gives `DATABASE_URL` (and `DATABASE_CA`), the first route
 * `PUBLIC_URL`. A variable set explicitly always wins.
 */
export type Environment = Record<string, string | undefined>;
/** The connection of a PostgreSQL service bound to the application: its URI and certificate. */
export declare function boundPostgres(vcapServices: string | undefined): {
    url: string;
    ca?: string;
} | undefined;
/** The environment of the application, completed with what the platform gives. */
export declare function platformEnvironment(env: Environment): Environment;
