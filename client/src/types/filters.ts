export type Filters = {
    importances: number[];
    statuses: string[];
    freeText: string;
};

export type FilterOptions = {
  signal?: AbortSignal;   // optional; used to cancel the request
  // you can add more, e.g. headers?: Record<string, string>;
};