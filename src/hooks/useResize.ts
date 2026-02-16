import { BREAKPOINTS } from '@/const';
import { debounce } from 'lodash-es';
import { useState } from 'react';
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect';

type ScreenData = {
  screenType: keyof typeof BREAKPOINTS;
  breakpointSize: number;
};

const DEFAULT_DATA: ScreenData = {
  screenType: 'desktop',
  breakpointSize: BREAKPOINTS.desktop,
};

const getScreenData = (): ScreenData => {
  if (typeof window === 'undefined') {
    return DEFAULT_DATA;
  }

  const currentWidth = window.innerWidth;

  const isDesktop = currentWidth >= BREAKPOINTS.desktop;

  return {
    screenType: isDesktop ? 'desktop' : 'mobile',
    breakpointSize: isDesktop ? BREAKPOINTS.desktop : BREAKPOINTS.mobile,
  };
};

export const useResize = () => {
  const [screenData, setScreenData] = useState<ScreenData>(DEFAULT_DATA);

  const updateSize = () => {
    setScreenData(getScreenData());
  };

  useIsomorphicLayoutEffect(() => {
    updateSize();

    const handleResize = debounce(updateSize, 50);

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return screenData;
};
