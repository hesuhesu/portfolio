import { useEffect, useState } from 'react';

export const useDeviceType = () => {
  const getDevice = () => {
    const w = window.innerWidth;
    if (w <= 768) return 'mobile';
    if (w <= 1024) return 'tablet';
    return 'desktop';
  };

  const [device, setDevice] = useState(getDevice);

  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 768px)');
    const mqTablet = window.matchMedia('(max-width: 1024px)');

    const handler = () => setDevice(getDevice());

    mqMobile.addEventListener('change', handler);
    mqTablet.addEventListener('change', handler);

    return () => {
      mqMobile.removeEventListener('change', handler);
      mqTablet.removeEventListener('change', handler);
    };
  }, []);

  return device;
};
