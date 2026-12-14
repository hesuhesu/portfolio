import { useEffect, useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Tab1 from './features/Tab1';
import Tab1Modify from './features/Tab1Modify';
import Tab1Create from './features/Tab1Create';
import Tab2 from './features/Tab2';
import { useGetFranchiseFranchiseId } from './hooks/useGetFranchiseFranchiseId';
import FranchiseList from './features/FranchiseList';
import { useModal } from '../../../common/hooks/useModal';
import Tab3 from './features/Tab3';
import Tab4 from './features/Tab4';
import { useGetFranchiseContract } from './hooks/useGetFranchiseContract';
import { useGetFranchiseBankCode } from './hooks/useGetFranchiseBankCode';
import { useGetFranchise2 } from './hooks/useGetFranchise2';
import Tab5Kakao from './features/Tab5Kakao';

const Main = () => {
  const { handleModal } = useModal();
  const [selectFranchise, setSelectFranchise] = useState<number>(1);
  const [selectTabs, setSelectTabs] = useState<string>('가맹점 정보');
  const [editTab1Mode, setEditTab1Mode] = useState<number>(1);
  const { data: getFranchise } = useGetFranchise2({ showDisabled: true });
  const { data: getFranchiseBankCode } = useGetFranchiseBankCode();

  // franchiseList 준비되었을 때만 첫 번째 franchiseId 가져오기
  useEffect(() => {
    const firstFranchiseId = getFranchise?.[0]?.franchiseId ?? null;
    if (firstFranchiseId !== null) {
      setSelectFranchise(firstFranchiseId);
    }
  }, [getFranchise]);

  const { data: franchiseDetail } = useGetFranchiseFranchiseId(selectFranchise);
  const { data: getFranchiseContract } = useGetFranchiseContract();

  // 카카오 메시지 관리 탭은 직영 가맹점(franchiseCode H/HH)만 접근 가능.
  // 비직영 가맹점 전환 시 탭 5를 보고 있으면 '가맹점 정보'로 자동 이동.
  const franchiseCode = franchiseDetail?.franchiseCode;
  const isKakaoTabVisible = franchiseCode === 'H' || franchiseCode === 'HH';

  useEffect(() => {
    if (!isKakaoTabVisible && selectTabs === '카카오 메시지 관리') {
      setSelectTabs('가맹점 정보');
    }
  }, [isKakaoTabVisible, selectTabs]);

  const handleSelectTabs = (e: string | null) => {
    if (editTab1Mode === 2 || editTab1Mode === 3) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '수정 중 이동할 수 없습니다.',
        type: 'error',
      });
      return;
    }
    if (e) setSelectTabs(e);
  };

  return (
    <>
      <h3 className="page_title mb-20px">가맹점 관리</h3>
      <div className="page_leftbar">
        <div className="page_left_container">
          <div className="card mycard h-1536px">
            <FranchiseList
              data={getFranchise}
              selectFranchise={selectFranchise}
              editTab1Mode={editTab1Mode}
              setSelectFranchise={(id) => setSelectFranchise(id ?? 0)}
              setEditTab1Mode={setEditTab1Mode}
              setSelectTabs={setSelectTabs}
            />
          </div>
        </div>
        <div className="page_right_container">
          <Tabs
            activeKey={selectTabs}
            className="my_tabs mb-20px"
            onSelect={(k) => handleSelectTabs(k)}
          >
            <Tab eventKey="가맹점 정보" title="가맹점 정보">
              {editTab1Mode === 1 ? (
                <Tab1
                  data={franchiseDetail}
                  setEditTab1Mode={setEditTab1Mode}
                  selectFranchise={selectFranchise}
                  getFranchiseBankCode={getFranchiseBankCode}
                />
              ) : editTab1Mode === 2 ? (
                <Tab1Modify
                  data={franchiseDetail}
                  setEditTab1Mode={setEditTab1Mode}
                  getFranchiseBankCode={getFranchiseBankCode}
                />
              ) : (
                <Tab1Create
                  setEditTab1Mode={setEditTab1Mode}
                  getFranchiseBankCode={getFranchiseBankCode}
                />
              )}
            </Tab>
            <Tab eventKey="직원 정보" title="직원 정보">
              <Tab2
                selectFranchise={selectFranchise}
                centerName={franchiseDetail?.centerName ?? ''}
                franchiseAllList={getFranchise}
              />
            </Tab>
            <Tab eventKey="계약서 관리" title="계약서 관리">
              <Tab3 getFranchiseContract={getFranchiseContract} />
            </Tab>
            <Tab eventKey="환전신청" title="환전신청">
              <Tab4 selectFranchise={selectFranchise} />
            </Tab>
            {isKakaoTabVisible && (
              <Tab eventKey="카카오 메시지 관리" title="카카오 메시지 관리">
                <Tab5Kakao selectFranchise={selectFranchise} />
              </Tab>
            )}
          </Tabs>
        </div>
      </div>
    </>
  );
};

export default Main;
