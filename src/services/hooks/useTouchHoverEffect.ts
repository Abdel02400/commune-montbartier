import { useEffect, type RefObject } from 'react';

export function useTouchHoverEffect(ref: RefObject<HTMLElement|null>): void {
    const touchHoverEffectClass = getComputedStyle(document.documentElement)
        .getPropertyValue('--touch-hover-effect');
    const handleTouchStart = (): void => ref.current?.classList.add(touchHoverEffectClass);
    const handleTouchEnd = (): void => ref.current?.classList.remove(touchHoverEffectClass);

    useEffect(() => {
        const currentRef = ref.current;
        currentRef?.addEventListener('touchstart', handleTouchStart);
        currentRef?.addEventListener('touchend', handleTouchEnd);

        return () => {
            currentRef?.removeEventListener('touchstart', handleTouchStart);
            currentRef?.removeEventListener('touchend', handleTouchEnd);
        };
    });
}