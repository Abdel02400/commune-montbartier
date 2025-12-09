import { useRef, type ReactElement } from 'react';
import ArrowDownIcon from '@components/icons/ArrowDownIcon';
import { useTouchHoverEffect } from '@hooks/useTouchHoverEffect';
import { useRedirect } from '@hooks/useRedirect';
import { useAppDispatch, useAppSelector } from '@store/hook';
import { setCurrentOpenSubmenu, setIsOpenMobileMenu } from '@store/slices/globalDataSlice';
import { path } from '@router/route.utils';
import type { NavigationMenuType } from '@models/navigation/navigation';
import { clsx } from '@utils/styles/styles';

type PanelMenuTitleType = {
    item: NavigationMenuType;
}

function PanelMenuTitle({ item }: PanelMenuTitleType): ReactElement {
    const currentOpenSubmenu = useAppSelector((state) => state.global_data.currentOpenSubmenu);
    const { redirect } = useRedirect();
    const dispatch = useAppDispatch();
    const panelMenuTitleRef = useRef<HTMLDivElement|null>(null);
    useTouchHoverEffect(panelMenuTitleRef);

    const handleClick = (): void => {
        if (item.SUBMENU) {
            dispatch(setCurrentOpenSubmenu(item.PATH !== currentOpenSubmenu ? item.PATH : undefined));
            return;
        };

        dispatch(setCurrentOpenSubmenu(undefined));
        dispatch(setIsOpenMobileMenu(false));
        redirect(path(item.PATH, null, false));
    };

    return (
        <div
            ref={panelMenuTitleRef}
            onClick={handleClick}
            className={clsx('panel-menu-title', currentOpenSubmenu === item.PATH && 'panel-menu-title__is-open')}
        >
            {item.LABEL}
            {item.SUBMENU && <ArrowDownIcon />}
        </div>
    );
}

export default PanelMenuTitle;