import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { useGetKakaoTemplateList } from '../hooks/useGetKakaoTemplateList';
import { usePostKakaoTemplateMatch } from '../hooks/usePostKakaoTemplateMatch';

interface KakaoTemplateSelectBodyProps {
  franchiseId: number;
  smsType: string;
  smsTypeDescription: string;
  currentCode: string | null;
  depth?: number;
}

/**
 * 동적 센터명 placeholder 패턴.
 * - franchiseId !== 2 (강남본점 외): 이 패턴을 포함한 템플릿만 노출 (센터명 동적 주입)
 * - franchiseId === 2 (강남본점): 이 패턴을 포함하지 않은 템플릿만 노출 (고정 "강남본점")
 *
 * 주의: 현재 고정 센터명 템플릿은 "강남본점" 1개뿐이라 역필터로 충분.
 * 향후 고정 센터명 템플릿이 추가되면 이 필터 로직 재검토 필요
 * (project_kakao_alimtalk.md "템플릿 franchiseId 필터링" 참조).
 */
const DYNAMIC_CENTER_PATTERN = '[하나히어링 보청기 #{센터명}]';

const KakaoTemplateSelectBody = ({
  franchiseId,
  smsType,
  smsTypeDescription,
  currentCode,
  depth = 2,
}: KakaoTemplateSelectBodyProps) => {
  const { data: templateList, isLoading } = useGetKakaoTemplateList();
  const { mutate, isPending } = usePostKakaoTemplateMatch({ depth });
  const [selectedCode, setSelectedCode] = useState<string | null>(currentCode);

  const filteredTemplateList = templateList.filter((tpl) => {
    const hasDynamic = tpl.templtContent.includes(DYNAMIC_CENTER_PATTERN);
    return franchiseId === 2 ? !hasDynamic : hasDynamic;
  });

  const handleSave = () => {
    if (!selectedCode) {
      // 선택된 코드가 없으면 매칭 해제와 동일
      mutate({ franchiseId, smsType, templateCode: null });
      return;
    }
    mutate({ franchiseId, smsType, templateCode: selectedCode });
  };

  const handleUnmatch = () => {
    mutate({ franchiseId, smsType, templateCode: null });
  };

  return (
    <>
      <Modal.Body>
        <div className="mb-10px">
          <span className="fw-bold">SMS 타입:</span> {smsTypeDescription}
        </div>

        {isLoading ? (
          <div className="text-center py-20px">불러오는 중...</div>
        ) : filteredTemplateList.length === 0 ? (
          <div className="text-center py-20px text-muted">
            해당 가맹점에서 사용 가능한 알림톡 템플릿이 없습니다.
          </div>
        ) : (
          <div
            className="table_scroll"
            style={{ maxHeight: '560px', overflowY: 'auto' }}
          >
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '50px' }} />
                <col style={{ width: '20%' }} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th className="text-center">선택</th>
                  <th>템플릿명</th>
                  <th>템플릿</th>
                </tr>
              </thead>
              <tbody>
                {filteredTemplateList.map((tpl) => (
                  <tr
                    key={tpl.templtCode}
                    className={selectedCode === tpl.templtCode ? 'grey' : ''}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedCode(tpl.templtCode)}
                  >
                    <td className="text-center">
                      <input
                        type="radio"
                        name="kakaoTemplate"
                        value={tpl.templtCode}
                        checked={selectedCode === tpl.templtCode}
                        onChange={() => setSelectedCode(tpl.templtCode)}
                      />
                    </td>
                    <td>{tpl.templtName}</td>
                    <td>
                      <code>{tpl.templtCode}</code>
                      <div className="small text-muted mt-2px">
                        {tpl.templtContent}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Modal.Body>
      <Modal.Footer>
        <button
          type="button"
          className="btn btn-light color-3 btn_sm w-115px"
          onClick={handleUnmatch}
          disabled={isPending || !currentCode}
        >
          선택 해제
        </button>
        <button
          type="button"
          className="btn btn-primary w-115px btn_sm ms-5px"
          onClick={handleSave}
          disabled={isPending || isLoading}
        >
          저장
        </button>
      </Modal.Footer>
    </>
  );
};

export default KakaoTemplateSelectBody;
