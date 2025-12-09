import type { PropsWithChildren, ReactElement } from 'react';

function ExpansionPanel({ children }: PropsWithChildren): ReactElement {
    return (
        <div className='expansion-panel'>
            {children}
        </div>
    );
}

export default ExpansionPanel;