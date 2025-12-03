import type { ReactElement } from 'react';
import { useLockBodyScroll } from '@hooks/useLockBodyScroll';
import { NAVIGATION_NAME } from '@config/navigation/navigation';
import ExpansionPanel from '@components/ExpansionPanel/ExpansionPanel';
import ExpansionPanelSummary from '@components/ExpansionPanel/ExpansionPanelSummary';
import PanelMenuTitle from '@components/PanelMenuTitle/PanelMenuTitle';
import { basePath as path } from '@router/route.utils';

type Props = {
  setIsOpenMobileMenu: () => void;
};

function HeaderMobileMenu({ setIsOpenMobileMenu }: Props): ReactElement {
    useLockBodyScroll();

    return (
        <div className='header__mobile-menu'>
            {NAVIGATION_NAME.map((item, key) => (
                <ExpansionPanel
                    key={key}
                    expanded={true}
                >
                    <ExpansionPanelSummary>
                        <PanelMenuTitle
                            title={item.NAME}
                            setIsOpenMobileMenu={setIsOpenMobileMenu}
                            path={item.hasOwnProperty('REDIRECT') ? path(item.REDIRECT, null, false) : null}
                            hasSubmenu={item.hasOwnProperty('SUBMENU')}
                        />
                    </ExpansionPanelSummary>
                </ExpansionPanel>
            ))}
        </div>
    );
}

export default HeaderMobileMenu;