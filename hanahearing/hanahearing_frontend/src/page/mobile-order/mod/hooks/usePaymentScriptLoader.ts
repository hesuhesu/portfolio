import { useEffect } from 'react';

export const usePaymentScriptLoader = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://stdpay.inicis.com/stdjs/INIStdPay.js';
    script.async = true;
    script.charset = 'UTF-8';
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);
};
