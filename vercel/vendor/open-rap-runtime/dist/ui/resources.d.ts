/**
 * The OpenUI5 resources of the generated UI, served from the npm packages of OpenUI5
 * (`@openui5/*`, Apache-2.0) without a UI5 build: the sources of the libraries, and the theme
 * CSS compiled on first request with less-openui5 (Apache-2.0), then cached.
 */
export declare const OPENUI5_LIBRARIES: string[];
export interface Resource {
    body: Buffer | string;
    type: string;
}
export declare class Ui5Resources {
    private readonly roots;
    private readonly themes;
    private builder;
    private readonly require;
    /** `from`: a directory whose node_modules hold the OpenUI5 packages (the application). */
    constructor(from: string, libraries?: string[]);
    /** A resource by its path below `resources/` (`sap/m/Button.js`). */
    get(resource: string): Promise<Resource | undefined>;
    /** Compiles `<lib>/themes/<theme>/library.source.less` with all the packages as roots. */
    private theme;
}
