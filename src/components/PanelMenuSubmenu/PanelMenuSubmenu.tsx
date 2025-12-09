import { useRef, type ReactElement } from 'react';
import type { AllSubMenuType, NavigationMenuType } from '@models/navigation/navigation';
import { useAppDispatch, useAppSelector } from '@store/hook';
import { useRedirect } from '@hooks/useRedirect';
import {path } from '@router/route.utils';
import { setIsOpenMobileMenu } from '@store/slices/globalDataSlice';
import { useTouchHoverEffect } from '@hooks/useTouchHoverEffect';
import { clsx } from '@utils/styles/styles';

type PanelMenuSubMenuType = {
    item: NavigationMenuType;
}

function PanelMenuSubmenu({ item }: PanelMenuSubMenuType): ReactElement {
    const submenusRef = useRef<(HTMLLIElement|null)[]>([]);
    const currentOpenSubmenu = useAppSelector((state) => state.global_data.currentOpenSubmenu);
    const dispatch = useAppDispatch();
    const { redirect } = useRedirect();
    useTouchHoverEffect(submenusRef);

    const handleClick = (submenu: AllSubMenuType): void => {
        dispatch(setIsOpenMobileMenu(false));
        redirect(path(item.PATH, { submenu }, false));
    };

    return (
        <div className={clsx('panel-menu-submenu', currentOpenSubmenu === item.PATH && 'panel-menu-submenu__is-open')}>
            <ul className='panel-menu-submenu__items'>
                {item.SUBMENU?.map((submenu, key) => (
                    <li
                        ref={(ref) => { submenusRef.current[key] = ref; }}
                        className='panel-menu-submenu__item' 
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

export default PanelMenuSubmenu;