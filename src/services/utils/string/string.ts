/**
 * Permet de convertir du camel case en un slug, ex: errorCode => error-code
 * @param str string
 * @returns string
 */
export const camelToSlugUri = (str: string) => str.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);