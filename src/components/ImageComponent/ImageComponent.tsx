import { useState, type ReactElement } from 'react';
import { assets } from '@utils/assets/assets';
import { clsx } from '@utils/styles/styles';

type Props = {
  imageSrc: string;
  imageAlt: string;
  name: string;
  externalSrc?: boolean;
};

function ImageComponent(props: Props): ReactElement {
    const { imageSrc, imageAlt, name, externalSrc = false } = props;
    const [isImageLoaded, setIsImageLoaded] = useState<boolean>(false);

    return (
        <div className={clsx(name, 'image-component', !isImageLoaded && 'image-component__skeleton')}>
            <img
                onLoad={() => setIsImageLoaded((prevState) => !prevState)}
                src={externalSrc ? imageSrc : assets(imageSrc)}
                alt={imageAlt}
                draggable={false}
            />
        </div>
    );
}

export default ImageComponent;
