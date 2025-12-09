import type { NavigationMenuType, SubMenuType } from '@models/navigation/navigation';

export const ECONOMIC_LIFE_SUBMENU_NAME = {
    MUNICIPAL_POST_OFFICE: 'municipal-post-office',
    JOB_SEARCH: 'job-search',
    ARTISAN_TRADERS: 'artisan-traders',
    LOGISTICS_ZONE: 'logistics-zone',
    AGRICULTURE: 'agriculture',
    PUBLIC_PROCUREMENT: 'public-procurement',
    MISCELLANEOUS_INFORMATION: 'miscellaneous-information'
} as const;

const ECONOMIC_LIFE_SUBMENU: SubMenuType<ObjectValues<typeof ECONOMIC_LIFE_SUBMENU_NAME>> = [
    { LABEL: 'Agence Postale Communale', PATH: ECONOMIC_LIFE_SUBMENU_NAME.MUNICIPAL_POST_OFFICE },
    { LABEL: 'Emploi recherche', PATH: ECONOMIC_LIFE_SUBMENU_NAME.JOB_SEARCH },
    { LABEL: 'Artisans commerçants', PATH: ECONOMIC_LIFE_SUBMENU_NAME.ARTISAN_TRADERS },
    { LABEL: 'Zone logistique', PATH: ECONOMIC_LIFE_SUBMENU_NAME.LOGISTICS_ZONE },
    { LABEL: 'Agriculture', PATH: ECONOMIC_LIFE_SUBMENU_NAME.AGRICULTURE },
    { LABEL: 'Marchés publics', PATH: ECONOMIC_LIFE_SUBMENU_NAME.PUBLIC_PROCUREMENT },
    { LABEL: 'Infos diverses', PATH: ECONOMIC_LIFE_SUBMENU_NAME.MISCELLANEOUS_INFORMATION }
];

export const ECONOMIC_LIFE_NAVIGATION: NavigationMenuType = {
    LABEL: 'Vie économique',
    PATH: 'economic_life',
    SUBMENU: ECONOMIC_LIFE_SUBMENU
};