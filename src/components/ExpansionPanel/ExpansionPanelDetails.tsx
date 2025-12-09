import type { PropsWithChildren, ReactElement } from 'react';

function ExpansionPanelDetails({ children }: PropsWithChildren): ReactElement {
    return (
        <div className='expansion-panel-details'>
            {children}
        </div>
    );
}

export default ExpansionPanelDetails;