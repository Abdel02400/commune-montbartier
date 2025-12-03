import type { PropsWithChildren, ReactElement } from 'react';

type ExpansionPanelType = {
    expanded: boolean;
} & PropsWithChildren;

function ExpansionPanel({ expanded, children }: ExpansionPanelType): ReactElement {
    return (
        <div className='expansion-panel'>
            {children}
        </div>
    );
}

export default ExpansionPanel;