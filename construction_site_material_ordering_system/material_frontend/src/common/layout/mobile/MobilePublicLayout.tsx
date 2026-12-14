// import { useAtomValue } from 'jotai';
// import React from 'react';
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
// import {
//   modal_state_atom1,
//   modal_state_atom2,
//   modal_state_atom3,
//   modal_state_atom4,
//   modal_state_atom5,
// } from '../components/modal/state';
// import { CustomModal } from '../components/modal/CustomModal';

const MobilePublicLayout = () => {
  return (
    <>
      {/* <CustomModal modalState={modalState1} />
      <CustomModal modalState={modalState2} />
      <CustomModal modalState={modalState3} />
      <CustomModal modalState={modalState4} />
      <CustomModal modalState={modalState5} /> */}

      <div className='login_wrap'>
        <section className='login_contents'>
          <Outlet />
        </section>
      </div>
    </>
  );
};

export default MobilePublicLayout;
