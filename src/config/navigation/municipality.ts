const MUNICIPALITY_SUBMENU_NAME = {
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
};

const MUNICIPALITY_SUBMENU: SubMenuType = {
    [MUNICIPALITY_SUBMENU_NAME.MARITAL_STATUS]: 'État civil',
    [MUNICIPALITY_SUBMENU_NAME.WORD_FROM_MAYOR]: 'Le mot du maire',
    [MUNICIPALITY_SUBMENU_NAME.ELECTED_OFFICIALS]: 'Nos élus',
    [MUNICIPALITY_SUBMENU_NAME.COMMISSIONS_AND_DELEGATIONS]: 'Commissions et délégations',
    [MUNICIPALITY_SUBMENU_NAME.FINANCE_BUDGET]: 'Budget finances',
    [MUNICIPALITY_SUBMENU_NAME.CITY_COUNCIL_REPORTS]: 'Comptes rendus du Conseil municipal',
    [MUNICIPALITY_SUBMENU_NAME.OUR_VILLAGE]: 'Notre village',
    [MUNICIPALITY_SUBMENU_NAME.OUR_STORY]: 'Notre histoire',
    [MUNICIPALITY_SUBMENU_NAME.MUNICIPAL_BULLETIN]: 'Bulletin municipal',
    [MUNICIPALITY_SUBMENU_NAME.PCS_MUNICIPAL_EMERGENCY_PLAN]: 'PCS plan communal sauvegarde'
};

export const MUNICIPALITY_NAVIGATION: NavigationMenuType = {
    NAME: 'Municipalité',
    SUBMENU: MUNICIPALITY_SUBMENU
};