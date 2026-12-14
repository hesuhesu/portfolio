import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { usePostBrandTemplateList } from '../hooks/usePostBrandTemplateList';
import { usePostKakaoTemplateMatch } from '../../alim/hooks/usePostKakaoTemplateMatch';

interface BrandTemplateSelectBodyProps {
  franchiseId: number;
  smsType: string;
  smsTypeDescription: string;
  currentCode: string | null;
  depth?: number;
}

/**
 * 브랜드 메시지 템플릿 선택 모달.
 * 알림톡 매칭 테이블의 B(생일) 행에서 호출. 매칭 저장은 알림톡과 동일한 postKakaoTemplatesMatchApi를
 * 사용하되 smsType='B'로 전달 → 백엔드 KakaoMessageService.upsertMatch에서 brand 테이블로 분기.
 *
 * 알림톡 KakaoTemplateSelectBody와의 차이:
 * - 브랜드 템플릿 목록 사용 (postBrandTemplatesListApi)
 * - DYNAMIC_CENTER_PATTERN 필터링 없음 (브랜드 템플릿 풀은 알림톡과 다름)
 */
const BrandTemplateSelectBody = ({
  franchiseId,
  smsType,
  smsTypeDescription,
  currentCode,
  depth = 2,
}: BrandTemplateSelectBodyProps) => {
  const { data: templateList, isLoading } = usePostBrandTemplateList();
  const { mutate, isPending } = usePostKakaoTemplateMatch({ depth });
  const [selectedCode, setSelectedCode] = useState<string | null>(currentCode);

  const handleSave = () => {
    if (!selectedCode) {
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
        ) : templateList.length === 0 ? (
          <div className="text-center py-20px text-muted">
            사용 가능한 브랜드 메시지 템플릿이 없습니다.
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
                {templateList.map((tpl) => (
                  <tr
                    key={tpl.templateCode}
                    className={selectedCode === tpl.templateCode ? 'grey' : ''}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedCode(tpl.templateCode)}
                  >
                    <td className="text-center">
                      <input
                        type="radio"
                        name="brandTemplate"
                        value={tpl.templateCode}
                        checked={selectedCode === tpl.templateCode}
                        onChange={() => setSelectedCode(tpl.templateCode)}
                      />
                    </td>
                    <td>{tpl.templtName}</td>
                    <td>
                      <code>{tpl.templateCode}</code>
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

export default BrandTemplateSelectBody;
