import type { NavigationMenuType, SubMenuType } from '@models/navigation/navigation';

export const INTERCOMMUNALITY_SUBMENU_NAME = {
    INFO_COM_COM_GS82: 'info-com-com-gs82'
} as const;

const INTERCOMMUNALITY_SUBMENU: SubMenuType<ObjectValues<typeof INTERCOMMUNALITY_SUBMENU_NAME>> = [
    { LABEL: 'Infos Com Com GS82', PATH: INTERCOMMUNALITY_SUBMENU_NAME.INFO_COM_COM_GS82 }
];

export const INTERCOMMUNALITY_NAVIGATION: NavigationMenuType = {
    LABEL: 'Intercommunalité',
    PATH: 'intercommunality',
    SUBMENU: INTERCOMMUNALITY_SUBMENU
};