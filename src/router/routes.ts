import { ROUTE_PREFIX } from '@config/generic';

const asRouteType = <T>(r: { [K in keyof T]: RouteType }) => r;

export const routes = asRouteType({
    home: {
        path: `${ROUTE_PREFIX}`
    },
    municipality: {
        path: `${ROUTE_PREFIX}municipality/{submenu}`
    },
    childhood_youth: {
        path: `${ROUTE_PREFIX}childhood-youth/{submenu}`
    },
    economic_life: {
        path: `${ROUTE_PREFIX}economic-life/{submenu}`
    },
    urban_planning: {
        path: `${ROUTE_PREFIX}urban-planning/{submenu}`
    },
    sport_culture: {
        path: `${ROUTE_PREFIX}sport-culture/{submenu}`
    },
    pratical_life: {
        path: `${ROUTE_PREFIX}pratical_life/{submenu}`
    },
    intercommunality: {
        path: `${ROUTE_PREFIX}intercommunality/{submenu}`
    },
    contact: {
        path: `${ROUTE_PREFIX}contact`
    },
});