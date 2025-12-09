type ObjectKeys<T extends object> = keyof T;
type ObjectValues<T extends object> = T[keyof T];