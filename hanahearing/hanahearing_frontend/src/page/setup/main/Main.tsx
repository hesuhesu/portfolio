import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useState } from 'react';
import Setup from './features/Setup';
import SetupModify from './features/SetupModify';
import { useGetSystemSetting } from './hooks/useGetSystemSetting';

const Main = () => {
  const [selectTab1Mode, setSelectTab1Mode] = useState<number>(1); // 1: 기본, 2: 수정
  const { data: getSystemSetting } = useGetSystemSetting();

  return (
    <>
      <Tabs defaultActiveKey="설정" className="my_tabs mb-20px">
        <Tab eventKey="설정" title="설정">
          {selectTab1Mode === 1 ? (
            <Setup
              getSystemSetting={getSystemSetting}
              setSelectTab1Mode={setSelectTab1Mode}
            />
          ) : (
            <SetupModify
              getSystemSetting={getSystemSetting}
              setSelectTab1Mode={setSelectTab1Mode}
            />
          )}
        </Tab>
      </Tabs>
    </>
  );
};

export default Main;
