import type { routes } from '@router/routes';

export type GlobalDataStateType = {
    isOpenMobileMenu: boolean;
    currentOpenSubmenu?: keyof typeof routes;
}