const CHILDHOOD_YOUTH_SUBMENU_NAME = {
    YOUTH_MUNICIPAL_COUNCIL: 'youth-municipal-council',
    SCHOOL: 'school',
    SCHOOL_RESTAURANT: 'school-restaurant',
    LEISURE_CENTERS: 'leisure-centers',
    SCHOOL_TRANSPORT: 'school-transport',
    CHILDMINDERS: 'childminders'
};

const CHILDHOOD_YOUTH_SUBMENU: SubMenuType = {
    [CHILDHOOD_YOUTH_SUBMENU_NAME.YOUTH_MUNICIPAL_COUNCIL]: 'CMJ Conseil Municipal Des Jeunes',
    [CHILDHOOD_YOUTH_SUBMENU_NAME.SCHOOL]: 'L\'école',
    [CHILDHOOD_YOUTH_SUBMENU_NAME.SCHOOL_RESTAURANT]: 'Restaurant scolaire',
    [CHILDHOOD_YOUTH_SUBMENU_NAME.LEISURE_CENTERS]: 'Les accueils de loisirs',
    [CHILDHOOD_YOUTH_SUBMENU_NAME.SCHOOL_TRANSPORT]: 'Transports scolaires',
    [CHILDHOOD_YOUTH_SUBMENU_NAME.CHILDMINDERS]: 'Les assistantes maternelles'
};

export const CHILDHOOD_YOUTH_NAVIGATION: NavigationMenuType = {
    name: 'Enfance - Jeunesse',
    submenu: CHILDHOOD_YOUTH_SUBMENU
};