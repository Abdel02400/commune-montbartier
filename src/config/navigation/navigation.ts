import type { NavigationMenuType } from '@models/navigation/navigation';
import { CHILDHOOD_YOUTH_NAVIGATION } from './childhood-youth';
import { ECONOMIC_LIFE_NAVIGATION } from './economic-life';
import { HOME_NAVIGATION } from './home';
import { MUNICIPALITY_NAVIGATION } from './municipality';
import { CONTACT_NAVIGATION } from './contact';
import { INTERCOMMUNALITY_NAVIGATION } from './intercommunality';
import { PRATICAL_LIFE_NAVIGATION } from './pratical-life';

// export const NAVIGATION_NAME: NavigationNameType = {
//     HOME: 'Accueil',
//     MUNICIPALITY: 'Municipalité',
//     CHILDHOOD_YOUTH: 'Enfance - jeunesse',
//     ECONOMIC_LIFE: 'Vie économique',
//     URBAN_PLANNING: 'Urbanisme',
//     SPORT_CULTURE: 'Sport - Culture',
//     PRATICAL_LIFE: 'Vie pratique',
//     INTERCOMMUNALITY: 'Intercommunalité',
//     CONTACT: 'Nous contacter'
// };

export const NAVIGATION_NAME: NavigationMenuType[] = [
    HOME_NAVIGATION,
    MUNICIPALITY_NAVIGATION,
    CHILDHOOD_YOUTH_NAVIGATION,
    ECONOMIC_LIFE_NAVIGATION,
    PRATICAL_LIFE_NAVIGATION,
    INTERCOMMUNALITY_NAVIGATION,
    CONTACT_NAVIGATION
];

// export const NAVIGATION_NAME = [
//     HOME_NAVIGATION,
//     MUNICIPALITY_NAVIGATION,
//     { CHILDHOOD_YOUTH: 'Enfance - jeunesse' },
//     { ECONOMIC_LIFE: 'Vie économique' },
//     { URBAN_PLANNING: 'Urbanisme' },
//     { SPORT_CULTURE: 'Sport - Culture' },
//     { PRATICAL_LIFE: 'Vie pratique' },
//     { INTERCOMMUNALITY: 'Intercommunalité' },
//     { CONTACT: 'Nous contacter' }
// ];

// export const NAVIGATION = {
//     NAVIGATION_NAME.HOME,
//     NAVIGATION_NAME.MUNICIPALITY,
//     NAVIGATION_NAME.CHILDHOOD_YOUTH,
//     NAVIGATION_NAME.ECONOMIC_LIFE,
//     NAVIGATION_NAME.URBAN_PLANNING,
//     NAVIGATION_NAME.SPORT_CULTURE,
//     NAVIGATION_NAME.PRATICAL_LIFE,
//     NAVIGATION_NAME.INTERCOMMUNALITY,
//     NAVIGATION_NAME.CONTACT
// };