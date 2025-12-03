const ECONOMIC_LIFE_SUBMENU_NAME = {
    MUNICIPAL_POST_OFFICE: 'municipal-post-office',
    JOB_SEARCH: 'job-search',
    ARTISAN_TRADERS: 'artisan-traders',
    LOGISTICS_ZONE: 'logistics-zone',
    AGRICULTURE: 'agriculture',
    PUBLIC_PROCUREMENT: 'public-procurement',
    MISCELLANEOUS_INFORMATION: 'miscellaneous-information'
};

const ECONOMIC_LIFE_SUBMENU: SubMenuType = {
    [ECONOMIC_LIFE_SUBMENU_NAME.MUNICIPAL_POST_OFFICE]: 'Agence Postale Communale',
    [ECONOMIC_LIFE_SUBMENU_NAME.JOB_SEARCH]: 'Emploi recherche',
    [ECONOMIC_LIFE_SUBMENU_NAME.ARTISAN_TRADERS]: 'Artisans commerçants',
    [ECONOMIC_LIFE_SUBMENU_NAME.LOGISTICS_ZONE]: 'Zone logistique',
    [ECONOMIC_LIFE_SUBMENU_NAME.AGRICULTURE]: 'Agriculture',
    [ECONOMIC_LIFE_SUBMENU_NAME.PUBLIC_PROCUREMENT]: 'Marchés publics',
    [ECONOMIC_LIFE_SUBMENU_NAME.MISCELLANEOUS_INFORMATION]: 'Infos diverses'
};

export const ECONOMIC_LIFE_NAVIGATION: NavigationMenuType = {
    name: 'Vie économique',
    submenu: ECONOMIC_LIFE_SUBMENU
};