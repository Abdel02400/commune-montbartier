import { useEffect, type RefObject } from 'react';

type RefObjectElementType = (HTMLElement|null)[] | HTMLElement | null

export function useTouchHoverEffect(ref: RefObject<RefObjectElementType>): void {
    const touchHoverEffectClass = getComputedStyle(document.documentElement)
        .getPropertyValue('--touch-hover-effect');

    const handleTouchStart = (event: Event): void => (event.target as HTMLElement)?.classList.add(touchHoverEffectClass);
    const handleTouchEnd = (event: Event): void => (event.target as HTMLElement)?.classList.remove(touchHoverEffectClass);

    useEffect(() => {
        const currentRef = ref.current;
        const controller = new AbortController();

        if (Array.isArray(currentRef)) {
            currentRef.forEach((item) => {
                item?.addEventListener('touchstart', handleTouchStart, { signal: controller.signal });
                item?.addEventListener('touchend', handleTouchEnd, { signal: controller.signal });
            });
        } else {
            currentRef?.addEventListener('touchstart', handleTouchStart, { signal: controller.signal });
            currentRef?.addEventListener('touchend', handleTouchEnd, { signal: controller.signal });
        }

        return () => controller.abort();
    });
}