import { useState } from 'react';

type UseOpenHeaderMenuReturn = [
    boolean,
    () => void
]

export function useOpenHeaderMenu(): UseOpenHeaderMenuReturn {
    const [isOpenMobileMenu, setIsOpenMobileMenu] = useState<boolean>(false);

    return [
        isOpenMobileMenu,
        () => setIsOpenMobileMenu((prevState) => !prevState),
    ];
};