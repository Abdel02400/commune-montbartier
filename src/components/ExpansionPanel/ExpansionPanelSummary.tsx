import type { PropsWithChildren, ReactElement } from 'react';

function ExpansionPanelSummary({ children }: PropsWithChildren): ReactElement {
    return (
        <div className='expansion-panel-summary'>
            {children}
        </div>
    );
}

export default ExpansionPanelSummary;