/**
 * Value helps of the elements (`@Consumption.valueHelpDefinition: [{ entity: { name, element } }]`,
 * D44): the entity set listing the values, the element giving the value, the columns shown.
 */
import type { FieldModel, Model } from "./model.js";
export interface ValueHelp {
    /** Entity set of the value help entity. */
    set: string;
    /** Element of the value help entity giving the value. */
    element: string;
    label: string;
    /** Columns of the value help: the element first, then the other elements (at most five). */
    columns: Array<{
        property: string;
        label: string;
        string: boolean;
    }>;
    /**
     * The descriptions of the values, from the text entity (`_Text`, data category #TEXT): its
     * entity set, the element matching the value, the text, the language element.
     */
    text?: {
        set: string;
        key: string;
        element: string;
        label: string;
        language?: string;
    };
    /**
     * `additionalBinding`: other elements of the value help bound to local elements, as filter
     * (the local value restricts the list), result (the chosen row fills the local element) or both.
     */
    bindings?: Array<{
        local: string;
        element: string;
        usage: "filter" | "result" | "filterAndResult";
    }>;
    /** `useForValidation: true`: a value that is not in the list is an error (Common.ValueListForValidation). */
    validation?: boolean;
    /** `@ObjectModel.resultSet.sizeCategory: #XS` on the value help entity: a drop-down list (Common.ValueListWithFixedValues). */
    fixedValues?: boolean;
}
export declare function valueHelpOf(model: Model, field: FieldModel): ValueHelp | undefined;
