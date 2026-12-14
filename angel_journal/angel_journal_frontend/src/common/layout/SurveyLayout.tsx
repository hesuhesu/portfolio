import { useAtomValue } from 'jotai';
import { Outlet } from 'react-router-dom';
import { CustomModal } from '../components/modal/CustomModal';
import {
  modal_state_atom1,
  modal_state_atom2,
  modal_state_atom3,
  modal_state_atom4,
  modal_state_atom5,
} from '../components/modal/state';

const SurveyLayout = () => {
  const modalState1 = useAtomValue(modal_state_atom1);
  const modalState2 = useAtomValue(modal_state_atom2);
  const modalState3 = useAtomValue(modal_state_atom3);
  const modalState4 = useAtomValue(modal_state_atom4);
  const modalState5 = useAtomValue(modal_state_atom5);

  return (
    <>
      <CustomModal modalState={modalState1} />
      <CustomModal modalState={modalState2} />
      <CustomModal modalState={modalState3} />
      <CustomModal modalState={modalState4} />
      <CustomModal modalState={modalState5} />
      <div className='flex-center bg-green min-100vh'>
        <Outlet />
      </div>
    </>
  );
};

export default SurveyLayout;
