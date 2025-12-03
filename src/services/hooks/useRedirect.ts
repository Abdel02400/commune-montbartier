import { useNavigate } from 'react-router-dom';

type UseRedirectReturn = {
    /**
     * Permet une redirection sur une route de l'application
     * @param path string /!\ function path de @router/route.utils obligatoire
     * @returns void
     */
    redirect: RedirectType;

    /**
     * Permet une redirection sur un lien externe. Ex : pdf
     * @param path string
     * @returns void
     */
    redirectExternal: RedirectType;
}

export function useRedirect(): UseRedirectReturn {
    const navigate = useNavigate();

    const redirect = (path: string) => {
        if (typeof path !== 'string') throw new Error('path must be a string');
        navigate(path);
    };

    const redirectExternal = (path: string) => {
        if (typeof path !== 'string') throw new Error('path must be a string');
        window.location.href = path;
    };

    return {
        redirect,
        redirectExternal,
    };
}