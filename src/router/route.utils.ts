import { routes } from '@router/routes';
import { createRouter } from '@utils/router/create';

export const { path: basePath } = createRouter<typeof routes>(routes);