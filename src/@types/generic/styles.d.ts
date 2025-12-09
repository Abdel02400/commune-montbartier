/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-explicit-any */
type ClassDictionary = { [id: string]: any; }

interface ClassArray extends Array<ClassValue> {}

type ClassValue = string | number | ClassDictionary | ClassArray | undefined | null | boolean;