import type { ReactElement } from 'react';

type NewsSkeletonType = {
    amount?: IntRange<1, 6>;
}

function NewsSkeleton({ amount = 2 }: NewsSkeletonType): ReactElement {
    return (
        <div className='news-skeleton'>
            <div className='news-skeleton__items'>
                {Array.from({ length: amount }, (_, i) => (
                    <div key={i} className='news-skeleton__item'>
                        <div className='news-skeleton__item-image'></div>
                        <div className='news-skeleton__item-content'>
                            <div className='news-skeleton__item-content__title'></div>
                            <div className='news-skeleton__item-content__text'></div>
                            <div className='news-skeleton__item-content__link'></div>
                            <div className='news-skeleton__item-content__created-at'></div>
                        </div>
                    </div>
                ))}
            </div>
            <div className='news-skeleton__pagination'></div>
        </div>
    );
}

export default NewsSkeleton;