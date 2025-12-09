import { Suspense, type ReactElement } from 'react';
import NewsSkeleton from '@components/News/NewsSkeleton';
import News from '@components/News/News';
import { useLoadNews } from '@hooks/useLoadNews';

function NewsPagination(): ReactElement {
    const { fetchData } = useLoadNews();

    return (
        <div className='news-pagination'>
            <Suspense fallback={<NewsSkeleton />}>
                <News newsPromise={fetchData()} />
            </Suspense>
        </div>
    );
}

export default NewsPagination;