import type { NavigationMenuType, SubMenuType } from '@models/navigation/navigation';

export const CHILDHOOD_YOUTH_SUBMENU_NAME = {
    YOUTH_MUNICIPAL_COUNCIL: 'youth-municipal-council',
    SCHOOL: 'school',
    SCHOOL_RESTAURANT: 'school-restaurant',
    LEISURE_CENTERS: 'leisure-centers',
    SCHOOL_TRANSPORT: 'school-transport',
    CHILDMINDERS: 'childminders'
} as const;

const CHILDHOOD_YOUTH_SUBMENU: SubMenuType<ObjectValues<typeof CHILDHOOD_YOUTH_SUBMENU_NAME>> = [
    { LABEL: 'CMJ Conseil Municipal Des Jeunes', PATH: CHILDHOOD_YOUTH_SUBMENU_NAME.YOUTH_MUNICIPAL_COUNCIL },
    { LABEL: 'L\'école', PATH: CHILDHOOD_YOUTH_SUBMENU_NAME.SCHOOL },
    { LABEL: 'Restaurant scolaire', PATH: CHILDHOOD_YOUTH_SUBMENU_NAME.SCHOOL_RESTAURANT },
    { LABEL: 'Les accueils de loisirs', PATH: CHILDHOOD_YOUTH_SUBMENU_NAME.LEISURE_CENTERS },
    { LABEL: 'Transports scolaires', PATH: CHILDHOOD_YOUTH_SUBMENU_NAME.SCHOOL_TRANSPORT },
    { LABEL: 'Les assistantes maternelles', PATH: CHILDHOOD_YOUTH_SUBMENU_NAME.CHILDMINDERS }
];

export const CHILDHOOD_YOUTH_NAVIGATION: NavigationMenuType = {
    LABEL: 'Enfance - Jeunesse',
    PATH: 'childhood_youth',
    SUBMENU: CHILDHOOD_YOUTH_SUBMENU
};