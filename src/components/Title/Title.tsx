import type { ReactElement } from 'react';

type TitleProps = {
    text: string|ReactElement;
}

function Title({ text }: TitleProps): ReactElement {
    return (
        <h2 className='title'>{text}</h2>
    );
}

export default Title;