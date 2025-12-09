import type { routes } from '@router/routes';
import type { MUNICIPALITY_SUBMENU_NAME } from '@config/navigation/municipality';
import type { CHILDHOOD_YOUTH_SUBMENU_NAME } from '@config/navigation/childhood-youth';
import type { ECONOMIC_LIFE_SUBMENU_NAME } from '@config/navigation/economic-life';
import type { INTERCOMMUNALITY_SUBMENU_NAME } from '@config/navigation/intercommunality';
import type { PRATICAL_LIFE_SUBMENU_NAME } from '@config/navigation/pratical-life';

export type AllSubMenuType = ObjectValues<typeof MUNICIPALITY_SUBMENU_NAME> 
    | ObjectValues<typeof CHILDHOOD_YOUTH_SUBMENU_NAME>
    | ObjectValues<typeof ECONOMIC_LIFE_SUBMENU_NAME>
    | ObjectValues<typeof PRATICAL_LIFE_SUBMENU_NAME>
    | ObjectValues<typeof INTERCOMMUNALITY_SUBMENU_NAME>;

export type SubMenuType<T> = {
    LABEL: string;
    PATH: T;
}[];

export type NavigationMenuType = {
    LABEL: string;
    PATH: keyof typeof routes;
    SUBMENU?: SubMenuType<AllSubMenuType>;
};