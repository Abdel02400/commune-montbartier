import { useRef, type ReactElement } from 'react';
import { clsx } from '@utils/styles/styles';
import { useTouchHoverEffect } from '@hooks/useTouchHoverEffect';
import { useAppDispatch, useAppSelector } from '@store/hook';
import { setCurrentOpenSubmenu, setIsOpenMobileMenu } from '@store/slices/globalDataSlice';

function Hamburger(): ReactElement {
    const isOpenMobileMenu = useAppSelector((state) => state.global_data.isOpenMobileMenu);
    const dispatch = useAppDispatch();
    const hamburgerRef = useRef<HTMLDivElement|null>(null);
    useTouchHoverEffect(hamburgerRef);

    return (
        <div 
            ref={hamburgerRef} 
            className={clsx('hamburger', isOpenMobileMenu && 'hamburger__is-open')}
            onClick={() => {
                dispatch(setCurrentOpenSubmenu(undefined));
                dispatch(setIsOpenMobileMenu(!isOpenMobileMenu));
            }}
        >
            <span className='hamburger__item'></span>
        </div>
    );
}

export default Hamburger;
