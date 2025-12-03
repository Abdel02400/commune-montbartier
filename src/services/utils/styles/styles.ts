/* eslint-disable @typescript-eslint/no-unused-expressions */
type ClassDictionary = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [id: string]: any;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface ClassArray extends Array<ClassValue> {}

type ClassValue = string | number | ClassDictionary | ClassArray | undefined | null | boolean;

function toVal(mix: ClassValue) {
    let k;
    let y;
    let str = '';

    if (typeof mix === 'string' || typeof mix === 'number') {
        str += mix;
    } else if (typeof mix === 'object') {
        if (Array.isArray(mix)) {
            for (k = 0; k < mix.length; k++) {
                if (mix[k]) {
                    if ((y = toVal(mix[k]))) {
                        str && (str += ' ');
                        str += y;
                    }
                }
            }
        } else {
            if (mix === null) return str;

            for (k in mix) {
                if (mix[k]) {
                    str && (str += ' ');
                    str += k;
                }
            }
        }
    }

    return str;
}

/**
 * Permet de transformer un tableau de class en string
 * @param args ClassValue[]
 * @returns string
 */
export function clsx(...args: ClassValue[]): string {
    let i = 0;
    let tmp;
    let x;
    let str = '';
    while (i < args.length) {
        if ((tmp = args[i++])) {
            if ((x = toVal(tmp))) {
                str && (str += ' ');
                str += x;
            }
        }
    }
    return str;
}