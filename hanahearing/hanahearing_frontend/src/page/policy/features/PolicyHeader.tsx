import Tabs from 'react-bootstrap/Tabs';
import Tab from 'react-bootstrap/Tab';
import React from 'react';
import { useLocation } from 'react-router-dom';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';

export default function PolicyHeader() {
  const { pathname } = useLocation();
  const { goToNavigation } = useGoToNavigation();

  const getActiveKey = () => {
    if (pathname.includes('service')) return 'service';
    if (pathname.includes('privacy')) return 'privacy';

    return '';
  };

  const clickTab = (path: string) => {
    goToNavigation(`policy/${path}`, {}, false);
  };

  return (
    <>
      <h3 className="page_title mb-20px">이용약관 및 개인정보처리방침</h3>

      <Tabs
        defaultActiveKey="이용약관"
        className="my_tabs mb-20px"
        activeKey={getActiveKey()}
        onSelect={(k) => k && clickTab(k)}
      >
        <Tab eventKey={'service'} title={'이용약관'}></Tab>
        <Tab eventKey={'privacy'} title={'개인정보처리방침'}></Tab>
      </Tabs>
    </>
  );
}
