import { type ReactElement } from 'react';
import { useLockBodyScroll } from '@hooks/useLockBodyScroll';
import { NAVIGATION_NAME } from '@config/navigation/navigation';
import ExpansionPanel from '@components/ExpansionPanel/ExpansionPanel';
import ExpansionPanelSummary from '@components/ExpansionPanel/ExpansionPanelSummary';
import PanelMenuTitle from '@components/PanelMenuTitle/PanelMenuTitle';
import ExpansionPanelDetails from '@components/ExpansionPanel/ExpansionPanelDetails';
import PanelMenuSubmenu from '@components/PanelMenuSubmenu/PanelMenuSubmenu';

function HeaderMobileMenu(): ReactElement {
    useLockBodyScroll();

    return (
        <div className='header__mobile-menu'>
            {NAVIGATION_NAME.map((item, key) => (
                <ExpansionPanel key={key}>
                    <ExpansionPanelSummary>
                        <PanelMenuTitle item={item} />
                    </ExpansionPanelSummary>
                    {item.SUBMENU && (
                        <ExpansionPanelDetails>
                            <PanelMenuSubmenu item={item} />
                        </ExpansionPanelDetails>
                    )}
                </ExpansionPanel>
            ))}
        </div>
    );
}

export default HeaderMobileMenu;