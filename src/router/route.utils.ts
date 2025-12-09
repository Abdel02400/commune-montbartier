import { routes } from '@router/routes';
import { createRouter } from '@utils/router/create';

export const { path } = createRouter<typeof routes>(routes);