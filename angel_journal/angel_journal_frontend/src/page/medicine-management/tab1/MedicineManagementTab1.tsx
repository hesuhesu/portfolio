import { useAtomValue } from 'jotai';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useGetMedicine } from '../../../hooks/medicine/useGetMedicine';
import AllMedicineList from './features/AllMedicineList';
import RegisterSchoolMedicine from './features/RegisterSchoolMedicine';
import { schoolInfo } from '../../../common/state';
import { useModal } from '../../../common/hooks/useModal';
import MedicineRegisterRequestDetail from './mod/MedicineRegisterRequestDetail';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const MedicineManagementTab1 = () => {
  const location = useLocation();
  const school = useAtomValue(schoolInfo);

  const { handleModal } = useModal();
  const { data: getMedicine } = useGetMedicine(school?.oid ?? null);

  useEffect(() => {
    if (!location) return;
    if (location?.state?.modalOpen === true) {
      handleModal({
        isOpen: true,
        title: '의약품 등록 요청 상세보기',
        width: '1030px',
        contents: <MedicineRegisterRequestDetail />,
        type: '',
      });
    }
  }, [location]);

  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='약품관리' menu2='약품등록' />
        <div className='flex_row_between g-20px'>
          <AllMedicineList
            getMedicine={getMedicine}
            schoolOid={school?.oid ?? null}
          />
          <RegisterSchoolMedicine getMedicine={getMedicine} />
        </div>
      </div>
    </>
  );
};

export default MedicineManagementTab1;
