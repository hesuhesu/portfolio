/**
 * @file 업체관리 Tab5 — 룰 관리 컨테이너
 * @description 서브탭(룰 관리 / 스코어·가중치 / 위험도) 전환 및 companyId 하위 패널에 전달
 */
import { useState } from 'react';
import RiskLevelPanel from './tab5/RiskLevelPanel';
import RuleManagementPanel from './tab5/RuleManagementPanel';
import ScoreWeightPanel from './tab5/ScoreWeightPanel';
import TabSelect, { Tab5SubTab } from './tab5/TabSelect';

type Tab5Props = {
  companyId: number;
};

const Tab5 = ({ companyId }: Tab5Props) => {
  const [subTab, setSubTab] = useState<Tab5SubTab>('rules');

  return (
    <>
      <TabSelect activeSubTab={subTab} onChange={setSubTab} />
      {subTab === 'rules' && <RuleManagementPanel companyId={companyId} />}
      {subTab === 'scoreWeight' && <ScoreWeightPanel companyId={companyId} />}
      {subTab === 'riskLevel' && <RiskLevelPanel companyId={companyId} />}
    </>
  );
};

export default Tab5;
