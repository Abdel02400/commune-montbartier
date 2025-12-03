import { useRef, type ReactElement } from 'react';
import ArrowDownIcon from '@components/icons/ArrowDownIcon';
import { useTouchHoverEffect } from '@hooks/useTouchHoverEffect';
import { useRedirect } from '@hooks/useRedirect';

type PanelMenuTitleType = {
    title: string;
    path: string|null;
    hasSubmenu?: boolean;
    setIsOpenMobileMenu: () => void;
}

function PanelMenuTitle({ title, path, setIsOpenMobileMenu, hasSubmenu = true}: PanelMenuTitleType): ReactElement {
    const panelMenuTitleRef = useRef<HTMLDivElement|null>(null);
    const { redirect } = useRedirect();
    useTouchHoverEffect(panelMenuTitleRef);

    const handleClick = (): void => {
        if (path) {
            setIsOpenMobileMenu();
            redirect(path);
        };
        return;
    };

    return (
        <div onClick={handleClick} ref={panelMenuTitleRef} className='panel-menu-title'>
            {title}
            {hasSubmenu && <ArrowDownIcon />}
        </div>
    );
}

export default PanelMenuTitle;