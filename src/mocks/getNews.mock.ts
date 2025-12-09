/* eslint-disable max-len */
import { MOCK_REQUEST_TIMEOUT } from '@config/generic';
import { ResponseStatus, type DataNewsType, type Response } from '@models/http/http';

const NEWS_MOCK: DataNewsType[] = [
    { 
        imgSrc: 'http://www.montbartier.fr/fileadmin/_processed_/b/9/csm_concert_de_noel_cle_des_arts_46cb90af0d.jpg',
        title: 'la cle des arts',
        link: 'http://www.montbartier.fr/details-actualites/news/detail/News/la-cle-des-arts/',
        content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
        createdAt: '27/11/2025'
    },
    { 
        imgSrc: 'http://www.montbartier.fr/fileadmin/_processed_/e/f/csm_GRAND_SUD_82_DECHETS_2_b91702bf91.jpg',
        title: 'Déchèteries',
        link: 'http://www.montbartier.fr/details-actualites/news/detail/News/la-cle-des-arts/',
        content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
        createdAt: '27/11/2025'
    }
];

export const getNewsMock = (): Promise<Response<DataNewsType[]>> => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ status: ResponseStatus.Ok, data: NEWS_MOCK });
        }, MOCK_REQUEST_TIMEOUT);
    });
};