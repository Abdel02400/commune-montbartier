import { useEffect, useState, useMemo, useCallback } from 'react';

type UseScreenSizeReturn = {
  isLargeSize: boolean;
  isMediumSize: boolean;
  isSmallSize: boolean;
};

export function useScreenSize(): UseScreenSizeReturn {
    const breakpoints = useMemo(() => {
        const styles = getComputedStyle(document.documentElement);

        return {
            large: styles.getPropertyValue("--large-breakpoint"),
            medium: styles.getPropertyValue("--medium-breakpoint"),
            small: styles.getPropertyValue("--small-breakpoint")
        };
    }, []);

    const [size, setSize] = useState<UseScreenSizeReturn>(() => ({
        isLargeSize: window.matchMedia(`(min-width: ${breakpoints.large})`).matches,
        isMediumSize: window.matchMedia(`(min-width: ${breakpoints.medium})`).matches,
        isSmallSize: window.matchMedia(`(max-width: ${breakpoints.small})`).matches
    }));

    const onResize = useCallback(() => {
        setSize({
            isLargeSize: window.matchMedia(`(min-width: ${breakpoints.large})`).matches,
            isMediumSize: window.matchMedia(`(min-width: ${breakpoints.medium})`).matches,
            isSmallSize: window.matchMedia(`(max-width: ${breakpoints.small})`).matches
        });
    }, [breakpoints]);

    useEffect(() => {
        const controller = new AbortController();

        window.addEventListener("resize", onResize, {
            signal: controller.signal,
        });

        return () => controller.abort();
    }, [onResize]);

    return size;
}
