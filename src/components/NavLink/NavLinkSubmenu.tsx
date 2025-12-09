import type { ReactElement } from 'react';
import type { AllSubMenuType, NavigationMenuType } from '@models/navigation/navigation';
import { useRedirect } from '@hooks/useRedirect';
import { path } from '@router/route.utils';

type NavLinkSubmenuType = {
    item: NavigationMenuType;
    handleClose: () => void;
}

function NavLinkSubmenu({ item, handleClose }: NavLinkSubmenuType): ReactElement {
    const { redirect } = useRedirect();

    const handleClick = (submenu: AllSubMenuType): void => {
        handleClose();
        redirect(path(item.PATH, { submenu }, false));
    };

    return (
        <div className='nav-link-submenu'>
            <ul className='nav-link-submenu__items'>
                {item.SUBMENU?.map((submenu, key) => (
                    <li
                        className='nav-link-submenu__item' 
                        key={key} 
                        onClick={() => handleClick(submenu.PATH)}
                    >
                        {submenu.LABEL}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default NavLinkSubmenu;