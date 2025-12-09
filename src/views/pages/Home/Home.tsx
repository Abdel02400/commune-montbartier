import type { ReactElement } from 'react';
import SwiperBanner from '@components/SwiperBanner/SwiperBanner';
import OurNews from './components/OurNews';

function Home(): ReactElement {
    return (
        <div className='home'>
            <SwiperBanner />
            <OurNews />
        </div>
    );
}

export default Home;