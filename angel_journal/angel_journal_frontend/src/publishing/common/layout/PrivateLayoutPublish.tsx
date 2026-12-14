import React, { useState } from 'react';
import HeaderPublish from './HeaderPublish';
import { Outlet } from 'react-router-dom';
import FooterPublish from './FooterPublish';
import ScrollButton from '../../../common/components/scrollButton/ScrollButton';

const PrivateLayoutPublish = () => {
  const [showChat, setShowChat] = useState(false);

  return (
    <>
      <ScrollButton />
      <div className='private_wrap'>
        <HeaderPublish />
        <Outlet />
        <FooterPublish />
      </div>
    </>
  );
};

export default PrivateLayoutPublish;
