export declare const Table: import("..").XRComponent<{
    columns?: unknown[];
}>;
type EColumn = {
    type: "text" | "number" | "date-single" | "select" | "url";
    key?: string;
    header?: string;
    width?: number;
    options?: {
        value: string;
        label: string;
    }[];
};
type ERow = {
    id: string;
    values: (string | number)[];
};
export declare const EditableTable: import("..").XRComponent<{
    name?: string;
    columns?: EColumn[];
    data?: ERow[];
}>;
export {};
