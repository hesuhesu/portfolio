import Modal from 'react-bootstrap/Modal';
import InputCheckC, {
  OptionCheckType,
} from '../../../../../../../common/component/fields/check/InputCheckC';
import { defaultRepair, RepairType } from '../../../../../../repair/interface';
import { useEffect, useState } from 'react';
import InputRadioC, {
  OptionRadioType,
} from '../../../../../../../common/component/fields/radio/InputRadioC';
import { useFormContext } from 'react-hook-form';
import { useModal } from '../../../../../../../common/hooks/useModal';

const checkLabelMap: Record<string, string[]> = {
  productSymptomsAidStatus: [
    '작동 안됨',
    '파손',
    '배터리 소모 많음',
    '간혈적 작동 중단',
    '청소',
    '기기점검',
    '기타',
  ],
  productSymptomsSoundQuality: [
    '소리 약함(출력 약함)',
    '소리 약함(출력 강함)',
    '배소리 울림(저음 강함)',
    '소리 찢어짐(고음 강함)',
    '잡음',
    '그 외 음질 불량',
  ],
  productSymptomsFunction: [
    '볼륨 조절기 불량',
    '음량 조절장치 불량',
    '배터리 도어핀 불량',
    '하우징 불량',
    '후크 불량',
    '손잡이 파손',
    '피팅 불량',
    '배터리 도어 불량',
  ],
  productSymptomsShellStatus: [
    '통증',
    '파손',
    '피드백 발생',
    '크기 작음(헐거움)',
    '크기 큼(튀어나옴)',
    '코팅',
    '커널 부분 김',
    '커널 부분 짧음',
    '벤트 추가',
    '방향 교체',
  ],
  productSymptomsConsultation: [
    '쉘팅',
    '제작됨',
    '고객 지원됨',
    '수리비 발생시 전화 요망',
  ],
};

const radioLabelMap: Record<string, string[]> = {
  shellReworkColor: ['레드', '핑크', '블랙', '블루', '베이지'],
  shellReworkSide: ['그대로', '오른쪽', '왼쪽'],
  shellReworkOption: [
    'Two Vent1(1.4mm)',
    'On Vent(0.7mm)',
    'No Vent(벤트 없음)',
    'IROS(최대)',
  ],
};

export default function RepairSymptomAndReworkInner() {
  const { getValues, setValue } = useFormContext<RepairType>();
  const { resetModal } = useModal();

  // 조작 중인 체크 상태
  const [repairSymptom, setRepairSymptom] = useState<RepairType>(defaultRepair);

  // 체크 상태 동기화
  useEffect(() => {
    setRepairSymptom(getValues());
  }, []);

  // 증상 체크 옵션들
  const symptomOption = (
    key:
      | 'productSymptomsAidStatus'
      | 'productSymptomsSoundQuality'
      | 'productSymptomsFunction'
      | 'productSymptomsShellStatus'
      | 'productSymptomsConsultation',
  ): OptionCheckType[] => {
    return checkLabelMap[key].map((label, idx) => {
      const i = String(idx + 1);
      const list = repairSymptom[key].split('|');

      const clickHandlerCallback = () => {
        let newString = '';

        if (list.includes(i)) {
          newString = list.filter((item) => item !== i).join('|');
        } else {
          newString = [...list, i].join('|');
        }
        setRepairSymptom({ ...repairSymptom, [key]: newString });
      };

      return {
        label: label,
        id: `${key}${i}`,
        checked: list.includes(i),
        clickHandler: clickHandlerCallback,
      };
    });
  };

  // 재제작 라디오 옵션들
  const reworkOption = (
    key: 'shellReworkColor' | 'shellReworkSide' | 'shellReworkOption',
  ): OptionRadioType[] => {
    return radioLabelMap[key].map((label, idx) => {
      const i = String(idx + 1);
      const string = repairSymptom[key];

      return {
        label: label,
        id: `${key}${i}`,
        checked: string === i,
        value: i,
        clickHandler: () => setRepairSymptom({ ...repairSymptom, [key]: i }),
      };
    });
  };

  // 저장 버튼
  const btnSave = () => {
    setValue(
      'productSymptomsAidStatus',
      repairSymptom.productSymptomsAidStatus,
    );
    setValue(
      'productSymptomsSoundQuality',
      repairSymptom.productSymptomsSoundQuality,
    );
    setValue('productSymptomsFunction', repairSymptom.productSymptomsFunction);
    setValue(
      'productSymptomsShellStatus',
      repairSymptom.productSymptomsShellStatus,
    );
    setValue(
      'productSymptomsConsultation',
      repairSymptom.productSymptomsConsultation,
    );
    setValue('shellReworkColor', repairSymptom.shellReworkColor);
    setValue('shellReworkSide', repairSymptom.shellReworkSide);
    setValue('shellReworkOption', repairSymptom.shellReworkOption);

    resetModal(1);
  };

  return (
    <>
      <Modal.Body>
        <div className="table_stats">상품 증상 정보</div>
        <div className="table_scrollx">
          <table className="table table-bordered my_table mw-unset w-100">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>보청기 상태</th>
                <td>
                  <div className="mt-10px mb-15px">
                    <div className="row">
                      <InputCheckC
                        options={symptomOption('productSymptomsAidStatus')}
                        wrapperClassName={'col-3 gy-2'}
                      />
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <th>음질</th>
                <td>
                  <div className="mt-10px mb-15px">
                    <div className="row">
                      <InputCheckC
                        options={symptomOption('productSymptomsSoundQuality')}
                        wrapperClassName={'col-3 gy-2'}
                      />
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <th>기능</th>
                <td>
                  <div className="mt-10px mb-15px">
                    <div className="row">
                      <InputCheckC
                        options={symptomOption('productSymptomsFunction')}
                        wrapperClassName={'col-3 gy-2'}
                      />
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <th>쉘 상태</th>
                <td>
                  <div className="mt-10px mb-15px">
                    <div className="row">
                      <InputCheckC
                        options={symptomOption('productSymptomsShellStatus')}
                        wrapperClassName={'col-3 gy-2'}
                      />
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <th>상담 요청</th>
                <td>
                  <div className="mt-10px mb-15px">
                    <div className="row">
                      <InputCheckC
                        options={symptomOption('productSymptomsConsultation')}
                        wrapperClassName={'col-3 gy-2'}
                      />
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="table_stats mt-20px">셀 재제작 선택</div>
        <div className="table_scrollx">
          <table className="table table-bordered my_table mw-unset w-100">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>컬러</th>
                <td>
                  <InputRadioC options={[]} />
                  <div className="d-flex gap-15px">
                    <InputRadioC options={reworkOption('shellReworkColor')} />
                  </div>
                </td>
              </tr>
              <tr>
                <th>방향 교체</th>
                <td>
                  <div className="d-flex gap-15px">
                    <InputRadioC options={reworkOption('shellReworkSide')} />
                  </div>
                </td>
              </tr>
              <tr>
                <th>제조사별 기본 옵션들 추가</th>
                <td>
                  <div className="d-flex gap-15px">
                    <InputRadioC options={reworkOption('shellReworkOption')} />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary color-2 btn_sm w-60px"
          onClick={btnSave}
        >
          저장
        </button>
      </Modal.Footer>
    </>
  );
}
