import type { ReactElement } from 'react';
import Title from '@components/Title/Title';
import NewsPagination from '@components/NewsPagination/NewsPagination';

function OurNews(): ReactElement {
    return (
        <div className='our-news container'>
            <div className='our-news__content'>
                <Title text={(<>Nos <span>Actualités</span></>)} />
                <NewsPagination />
            </div>
        </div>
    );
}

export default OurNews;