import { useRef, type ReactElement } from 'react';
import { clsx } from '@utils/styles/styles';
import { useTouchHoverEffect } from '@hooks/useTouchHoverEffect';

type Props = {
  isOpenMobileMenu: boolean;
  setIsOpenMobileMenu: () => void;
};

function Hamburger({ isOpenMobileMenu, setIsOpenMobileMenu }: Props): ReactElement {
    const hamburgerRef = useRef<HTMLDivElement|null>(null);
    useTouchHoverEffect(hamburgerRef);

    return (
        <div 
            ref={hamburgerRef} 
            className={clsx('hamburger', isOpenMobileMenu && 'hamburger__is-open')}
            onClick={setIsOpenMobileMenu}
        >
            <span className='hamburger__item'></span>
        </div>
    );
}

export default Hamburger;
