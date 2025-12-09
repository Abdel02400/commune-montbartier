import type { PropsWithChildren, ReactElement } from 'react';
import { Swiper } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { type AutoplayOptions, type PaginationOptions, type SwiperModule } from 'swiper/types';

type SwiperComponentType = {
    displayPagination: boolean;
    enableLoop: boolean;
    enableAutoplay: boolean;
    autoplayDelay?: number;
} & PropsWithChildren;

const DEFAULT_AUTOPLAY_DELAY = 3000;

function SwiperComponent(props: SwiperComponentType): ReactElement {
    const {
        children,
        displayPagination,
        enableLoop,
        enableAutoplay,
        autoplayDelay = DEFAULT_AUTOPLAY_DELAY
    } = props;

    const paginationTemplate = (): PaginationOptions => {
        return {
            clickable: true,
            renderBullet: function (_, className) {
                return `<span class=${className}></span>`;
            },
        };
    };

    const getSwiperModule = (): SwiperModule[]|undefined => {
        const swiperModule = [];
        if (displayPagination) swiperModule.push(Pagination);
        if (enableAutoplay) swiperModule.push(Autoplay);
        return swiperModule.length > 0 ? swiperModule : undefined;
    };

    const getAutoplayOptions = (): AutoplayOptions|undefined => {
        if (!enableAutoplay) return undefined;
        return {
            delay: autoplayDelay
        };
    };

    return (
        <Swiper
            loop={enableLoop}
            pagination={displayPagination ? paginationTemplate(): undefined}
            modules={getSwiperModule()}
            autoplay={getAutoplayOptions()}
            className="swiper-component"
        >
            {children}
        </Swiper>
    );
}

export default SwiperComponent;