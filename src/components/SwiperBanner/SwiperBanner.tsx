import type { ReactElement } from 'react';
import { SwiperSlide } from 'swiper/react';
import SwiperComponent from '@components/SwiperComponent/SwiperComponent';
import ImageComponent from '@components/ImageComponent/ImageComponent';

const bannersSrc: string[] = [
    'banner-1.jpg',
    'banner-2.jpg',
    'banner-3.jpg',
    'banner-4.jpg',
];

function SwiperBanner(): ReactElement {
    const getSwiperBannerTemplate = (): ReactElement[] => {
        return bannersSrc.map((src: string, key: number) => {
            return (
                <SwiperSlide key={key}>
                    <ImageComponent name='swiper-banner__image' imageSrc={src} imageAlt='image de la bannière' />
                </SwiperSlide>
            );
        });
    };

    return (
        <div className='swiper-banner container'>
            <SwiperComponent
                enableLoop
                displayPagination
                enableAutoplay
            >
                {getSwiperBannerTemplate()}
            </SwiperComponent>
        </div>
    );
}

export default SwiperBanner;