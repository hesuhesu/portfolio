const Spinner = ({ fullscreen = false }: { fullscreen?: boolean }) => {
  return (
    <div className={fullscreen ? 'spinner-overlay' : 'spinner-inline'}>
      {/* <div className='spinner-circle' /> */}
      <img
        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo-white.svg`}
        alt='logo'
        className='spinner-logo'
        width={200}
        height={200}
      />
    </div>
  );
};

export default Spinner;

// import { useEffect, useState } from 'react';

// const Spinner = ({ fullscreen = false }: { fullscreen?: boolean }) => {
//   const [dots, setDots] = useState('.');

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setDots((prev) => {
//         if (prev.length >= 3) return '.';
//         return prev + '.';
//       });
//     }, 500);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className={fullscreen ? 'spinner-overlay' : 'spinner-inline'}>
//       <img
//         src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo-white.svg`}
//         alt='logo'
//         className='spinner-logo'
//         width={200}
//         height={200}
//       />

//       <p className='spinner-text'>
//         데이터를 불러오는 중입니다 잠시만 기다려 주세요{dots}
//       </p>
//     </div>
//   );
// };

// export default Spinner;
