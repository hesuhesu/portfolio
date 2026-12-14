import { useEffect, useState } from 'react';

const isMobileDevice = () => {
  return /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
};

export const useDeviceType = () => {
  const [device, setDevice] = useState(() =>
    isMobileDevice() ? 'mobile' : 'desktop',
  );

  useEffect(() => {
    const handler = () => {
      setDevice(isMobileDevice() ? 'mobile' : 'desktop');
    };

    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  return device;
};
