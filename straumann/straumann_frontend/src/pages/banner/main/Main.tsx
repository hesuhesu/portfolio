import { useState } from 'react';
import { useGetBanner } from '../../../hooks/배너관리/useGetBanner';
import { GetBannerForm } from '../../../interfaces/배너관리';
import List from './features/List';
import ModifyComponent from './features/ModifyComponent';
import RegisterComponent from './features/RegisterComponent';

const Main = () => {
  const [isRegister, setIsRegister] = useState<boolean>(false);
  const [modify, setModify] = useState<GetBannerForm | null>(null);

  const { data: getBanner, isFetched: isFetched } = useGetBanner();

  return (
    <>
      {isFetched && (
        <div className='fadeIn-1'>
          <h3 className='title'>배너 관리</h3>
          <List
            setIsRegister={setIsRegister}
            modify={modify}
            setModify={setModify}
            getBanner={getBanner}
          />
          {isRegister && <RegisterComponent setIsRegister={setIsRegister} />}
          {modify && (
            <ModifyComponent
              key={modify.bannerId}
              modify={modify}
              setModify={setModify}
            />
          )}
        </div>
      )}
    </>
  );
};

export default Main;
