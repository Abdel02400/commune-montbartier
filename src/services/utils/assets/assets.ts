/**
 * @returns boolean
 * Permet de contrôler si on est en local ou non
 */
const isLocal = (): boolean => {
    return import.meta.env.DEV;
};

/**
 *
 * @param path string
 * @returns string
 * Permet de charger les img correctement
 */
export function assets(path: string): string {
    if (isLocal()) return `/assets/images/${path}`;
    return `/build/images/${path}`;
}