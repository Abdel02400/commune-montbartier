import type { NavigationMenuType, SubMenuType } from '@models/navigation/navigation';

export const MUNICIPALITY_SUBMENU_NAME = {
    MARITAL_STATUS: 'marital-status',
    WORD_FROM_MAYOR: 'word-from-mayor',
    ELECTED_OFFICIALS: 'elected-official',
    COMMISSIONS_AND_DELEGATIONS: 'commissions-and-delegations',
    FINANCE_BUDGET: 'finance-budget',
    CITY_COUNCIL_REPORTS: 'city-council-reports',
    OUR_VILLAGE: 'our-village',
    OUR_STORY: 'our-story',
    MUNICIPAL_BULLETIN: 'municipal-bulletin',
    PCS_MUNICIPAL_EMERGENCY_PLAN: 'pcs-municipal-emergency-plan'
} as const;

const MUNICIPALITY_SUBMENU: SubMenuType<ObjectValues<typeof MUNICIPALITY_SUBMENU_NAME>> = [
    { LABEL: 'État civil', PATH: MUNICIPALITY_SUBMENU_NAME.MARITAL_STATUS },
    { LABEL: 'Le mot du maire', PATH: MUNICIPALITY_SUBMENU_NAME.WORD_FROM_MAYOR },
    { LABEL: 'Nos élus', PATH: MUNICIPALITY_SUBMENU_NAME.ELECTED_OFFICIALS },
    { LABEL: 'Commissions et délégations', PATH: MUNICIPALITY_SUBMENU_NAME.COMMISSIONS_AND_DELEGATIONS },
    { LABEL: 'Budget finances', PATH: MUNICIPALITY_SUBMENU_NAME.FINANCE_BUDGET },
    { LABEL: 'Comptes rendus du Conseil municipal', PATH: MUNICIPALITY_SUBMENU_NAME.CITY_COUNCIL_REPORTS },
    { LABEL: 'Notre village', PATH: MUNICIPALITY_SUBMENU_NAME.OUR_VILLAGE },
    { LABEL: 'Notre histoire', PATH: MUNICIPALITY_SUBMENU_NAME.OUR_STORY },
    { LABEL: 'Bulletin municipal', PATH: MUNICIPALITY_SUBMENU_NAME.MUNICIPAL_BULLETIN },
    { LABEL: 'PCS plan communal sauvegarde', PATH: MUNICIPALITY_SUBMENU_NAME.PCS_MUNICIPAL_EMERGENCY_PLAN }
];

export const MUNICIPALITY_NAVIGATION: NavigationMenuType = {
    LABEL: 'Municipalité',
    PATH: 'municipality',
    SUBMENU: MUNICIPALITY_SUBMENU
};