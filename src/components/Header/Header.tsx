import { type ReactElement } from 'react';
import ImageComponent from '@components/ImageComponent/ImageComponent';
import Hamburger from '@components/Hamburger/Hamburger';
import HeaderMobileMenu from './HeaderMobileMenu';
import { useOpenHeaderMenu } from '@hooks/useOpenHeaderMenu';
import { clsx } from '@utils/styles/styles';

function Header(): ReactElement {
    const [isOpenMobileMenu, setIsOpenMobileMenu] = useOpenHeaderMenu();

    return (
        <header className={clsx('header', isOpenMobileMenu && 'header__is-open')}>
            <nav className='header__navbar container'>
                <ImageComponent name='header__navbar-logo' imageSrc='logo.jpg' imageAlt='Blason de Montbartier' />
                <Hamburger
                    isOpenMobileMenu={isOpenMobileMenu}
                    setIsOpenMobileMenu={setIsOpenMobileMenu}
                />
            </nav>
            {isOpenMobileMenu && <HeaderMobileMenu setIsOpenMobileMenu={setIsOpenMobileMenu} />}
        </header>
    );
}

export default Header;