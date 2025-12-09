import type { ReactElement } from 'react';
import { NAVIGATION_NAME } from '@config/navigation/navigation';
import NavLink from '@components/NavLink/NavLink';

function HeaderMenu(): ReactElement {
    return (
        <div className='header__menu'>
            {NAVIGATION_NAME.map((item, key) => (
                <NavLink key={key} item={item} />
            ))}
        </div>
    );
}

export default HeaderMenu;