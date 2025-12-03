import { ROUTE_PREFIX } from '@config/generic';

const asRouteType = <T>(r: { [K in keyof T]: RouteType }) => r;

export const routes = asRouteType({
    home: {
        path: `${ROUTE_PREFIX}`
    },
    municipality: {
        path: `${ROUTE_PREFIX}municipality/{municipalitySubMenu}`
    },
    childhood_youth: {
        path: `${ROUTE_PREFIX}childhood-youth/{childhoodYouthSubMenu}`
    },
    economic_life: {
        path: `${ROUTE_PREFIX}economic-life/{economicLifeSubMenu}`
    },
    urban_planning: {
        path: `${ROUTE_PREFIX}urban-planning/{urbanPlanningSubMenu}`
    },
    sport_culture: {
        path: `${ROUTE_PREFIX}sport-culture/{sportCultureSubMenu}`
    },
    pratical_life: {
        path: `${ROUTE_PREFIX}pratical_life/{praticalLifeSubMenu}`
    },
    intercommunality: {
        path: `${ROUTE_PREFIX}intercommunality/{intercommunalitySubMenu}`
    },
    contact: {
        path: `${ROUTE_PREFIX}contact`
    },
});