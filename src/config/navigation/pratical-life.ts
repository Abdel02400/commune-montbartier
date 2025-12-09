import type { NavigationMenuType, SubMenuType } from '@models/navigation/navigation';

export const PRATICAL_LIFE_SUBMENU_NAME = {
    VIGILANT_NEIGHBORS: 'vigilant neighbors'
} as const;

const PRATICAL_LIFE_SUBMENU: SubMenuType<ObjectValues<typeof PRATICAL_LIFE_SUBMENU_NAME>> = [
    { LABEL: 'Voisins vigilants', PATH: PRATICAL_LIFE_SUBMENU_NAME.VIGILANT_NEIGHBORS }
];

export const PRATICAL_LIFE_NAVIGATION: NavigationMenuType = {
    LABEL: 'Vie pratique',
    PATH: 'pratical_life',
    SUBMENU: PRATICAL_LIFE_SUBMENU
};