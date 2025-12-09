import { useCallback, useEffect, type ReactElement } from 'react';
import ImageComponent from '@components/ImageComponent/ImageComponent';
import { clsx } from '@utils/styles/styles';
import { useAppDispatch, useAppSelector } from '@store/hook';
import { useScreenSize } from '@hooks/useScreenSize';
import { setIsOpenMobileMenu } from '@store/slices/globalDataSlice';
import HeaderMenu from './HeaderMenu';
import Hamburger from '@components/Hamburger/Hamburger';
import HeaderMobileMenu from './HeaderMobileMenu';

function Header(): ReactElement {
    const isOpenMobileMenu = useAppSelector((state) => state.global_data.isOpenMobileMenu);
    const { isLargeSize } = useScreenSize();
    const dispatch = useAppDispatch();

    const closeMobileMenu = useCallback(() => {
        if (isLargeSize && isOpenMobileMenu) dispatch(setIsOpenMobileMenu(false)); 
    }, [isLargeSize, isOpenMobileMenu, dispatch]);

    useEffect(() => {
        closeMobileMenu();
    }, [closeMobileMenu]);

    return (
        <header className={clsx('header', isOpenMobileMenu && 'header__is-open')}>
            <nav className='header__navbar container'>
                <ImageComponent name='header__navbar-logo' imageSrc='logo.jpg' imageAlt='Blason de Montbartier' />
                {isLargeSize ? <HeaderMenu /> : <Hamburger />}
            </nav>
            {isOpenMobileMenu && <HeaderMobileMenu />}
        </header>
    );
}

export default Header;