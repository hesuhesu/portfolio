import { useAtomValue } from 'jotai';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { schoolInfo } from '../../../../common/state';
import { useGetSymptom } from '../../../../hooks/symptom/useGetSymptom';
import { GetCommcodeForm } from '../../../../interface/commcode';

const SymptomDetailModal = ({ symptom }: { symptom: GetCommcodeForm }) => {
  const school = useAtomValue(schoolInfo);
  const { data: getSymptom } = useGetSymptom({
    schoolOid: school?.oid ?? null,
    symptomCategoryCode: symptom.code,
  });

  return (
    <>
      <div className='modal_body'>
        <div className='bg_wwrap h-275px'>
          <button className='color1 multiple_btn'>다중선택 완료</button>
          <div className='checkbox_sec_grid'>
            <div className='checkbox_group '>
              <input type='checkbox' className='my_checkbox' id='op1' />
              <label htmlFor='op1' className='popup_check_label'>
                찰과상
              </label>
            </div>
            <div className='checkbox_group'>
              <input type='checkbox' className='my_checkbox' id='op2' />
              <label htmlFor='op2' className='popup_check_label'>
                좌상
              </label>
            </div>
            <div className='checkbox_group'>
              <input type='checkbox' className='my_checkbox' id='op3' />
              <label htmlFor='op3' className='popup_check_label'>
                자상
              </label>
            </div>
            <div className='checkbox_group'>
              <input type='checkbox' className='my_checkbox' id='op4' />
              <label htmlFor='op4' className='popup_check_label'>
                동상
              </label>
            </div>
            <div className='checkbox_group'>
              <input type='checkbox' className='my_checkbox' id='op5' />
              <label htmlFor='op5' className='popup_check_label'>
                열상
              </label>
            </div>
            <div className='checkbox_group'>
              <input type='checkbox' className='my_checkbox' id='op6' />
              <label htmlFor='op6' className='popup_check_label'>
                화상
              </label>
            </div>
            <div className='checkbox_group'>
              <input type='checkbox' className='my_checkbox' id='op7' />
              <label htmlFor='op7' className='popup_check_label'>
                절상
              </label>
            </div>
            <div className='checkbox_group'>
              <input type='checkbox' className='my_checkbox' id='op8' />
              <label htmlFor='op8' className='popup_check_label'>
                절단상
              </label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SymptomDetailModal;
