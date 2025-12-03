type RouteType = {
    path: string;
};

type PathFunction<R extends Record<string, RouteType>> = (
    routeName: keyof R,
    options?: { [key: string]: string } | null,
    paramMustBeReplace?: boolean,
) => string;

type CreateRouterReturn<TRoutes extends Record<string, RouteType>> = { path: PathFunction<TRoutes> }