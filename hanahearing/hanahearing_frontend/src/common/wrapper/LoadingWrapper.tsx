import { useEffect, useState } from 'react';
import Spinner from '../component/Spinner';

/*

Provider : 전역적 세팅을 아래로 흘려주는 공급자 -> 외부 라이브러리 등 전역 변수를 이용함
Layout : 여러 페이지에서 공통으로 쓰는 UI 틀을 감싸는 컴포넌트
Wrapper : 특정 컴포넌트를 감싸서 기능이나 스타일을 추가하는 용도 -> 매우 유동적인 선언

<사용법>

useQuery, useMutation 으로 isLoading, isFetching 선언 후

<LoadingWrapper isLoading={isLoading || isFetching}> 
로 감싸기

* */

interface UseLoaderProps {
  isLoading: boolean;
  loadingTime?: number;
  children: React.ReactNode;
}

export const LoadingWrapper = ({
  isLoading,
  loadingTime = 300,
  children,
}: UseLoaderProps) => {
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isLoading) {
      setShowLoader(true);
    } else if (showLoader) {
      timer = setTimeout(() => {
        setShowLoader(false);
      }, loadingTime);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isLoading, loadingTime, showLoader]);

  if (showLoader) return <Spinner />;
  return <>{children}</>;
};
