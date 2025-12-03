type RedirectType = (path: string) => void;
type SubMenuType = { [key: string]: string; }

type NavigationMenuType = { 
    NAME: string;
    REDIRECT?: string;
    SUBMENU?: SubMenuType;
}