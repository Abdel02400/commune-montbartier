import { use, type ReactElement } from 'react';
import type { DataNewsType, Response } from '@models/http/http';
import ImageComponent from '@components/ImageComponent/ImageComponent';

type NewsType = {
    newsPromise: Promise<Response<DataNewsType[]>>;
}

function News({ newsPromise }: NewsType): ReactElement {
    const newsPromiseResult = use(newsPromise);

    return (
        <div className='news'>
            {newsPromiseResult.data?.map((news, key) => (
                <div key={key} className='news__item'>
                    <ImageComponent 
                        name='news__item-image'
                        imageSrc={news.imgSrc} 
                        imageAlt='image de la news'
                        externalSrc
                    />
                    <div className='news_item-content'>
                        <h3 className='news_item-content__title'>{news.title}</h3>
                        <p className='news_item-content__text'>{news.content}</p>
                        <a href={news.link} target='_blank'>En savoir plus</a>
                        <p className='news_item-content__created-at'>Date de création : {news.createdAt}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default News;