import { useState, type ReactElement } from 'react';
import type { NavigationMenuType } from '@models/navigation/navigation';
import { useRedirect } from '@hooks/useRedirect';
import { path } from '@router/route.utils';
import NavLinkSubmenu from './NavLinkSubmenu';
import ArrowDownIcon from '@components/icons/ArrowDownIcon';

type NavLinkType = {
    item: NavigationMenuType;
}

function NavLink({ item }: NavLinkType): ReactElement {
    const [displaySubmenu, setDisplaySubmenu] = useState<boolean>(false);
    const { redirect } = useRedirect();

    const handleClick = (): void => {
        if (item.SUBMENU) return;
        redirect(path(item.PATH, null, false));
    };

    return (
        <div 
            className='nav-link' 
            onClick={handleClick}
            onMouseEnter={() => setDisplaySubmenu((prevState) => !prevState)}
            onMouseLeave={() => setDisplaySubmenu((prevState) => !prevState)}
        >
            <p className='nav-link__item'>
                {item.LABEL}
                {item.SUBMENU && <ArrowDownIcon />}
            </p>
            {(item.SUBMENU && displaySubmenu) && (
                <NavLinkSubmenu item={item} handleClose={() => setDisplaySubmenu((prevState) => !prevState)} />
            )}
        </div>
    );
}

export default NavLink;