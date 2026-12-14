import { useState } from 'react';
import { GenericTable } from '../../../../../common/component/table/GenericTable';
import { Toggle } from '../../../../../common/component/toggle/Toggle';
import { useModal } from '../../../../../common/hooks/useModal';
import {
  GetBrandTemplatesListFormItem,
  GetKakaoTemplatesListFormItem,
  GetKakaoTemplatesMatchFormItem,
} from '../../../interface';
import { useGetKakaoTemplateList } from '../hooks/useGetKakaoTemplateList';
import { usePostKakaoTemplateMatchSendYn } from '../hooks/usePostKakaoTemplateMatchSendYn';
import { usePostBrandTemplateList } from '../../brand/hooks/usePostBrandTemplateList';
import KakaoTemplateSelectBody from '../mod/KakaoTemplateSelectBody';
import BrandTemplateSelectBody from '../../brand/mod/BrandTemplateSelectBody';

interface KakaoMatchTableProps {
  franchiseId: number | null;
  rows: GetKakaoTemplatesMatchFormItem[];
}

/**
 * 템플릿 코드 셀: 클릭 시 템플릿명/내용/버튼을 아코디언으로 펼침.
 * 알림톡 템플릿 목록에서 먼저 찾고, 없으면 브랜드 템플릿 목록에서 find (B 행 처리).
 */
const TemplateCell = ({
  templateCode,
  kakaoTemplateList,
  brandTemplateList,
}: {
  templateCode: string | null;
  kakaoTemplateList: GetKakaoTemplatesListFormItem[];
  brandTemplateList: GetBrandTemplatesListFormItem[];
}) => {
  const [open, setOpen] = useState(false);

  if (!templateCode) {
    return <span className="pill_status h-30px color-3">없음</span>;
  }

  // kakao 템플릿 풀에서 먼저 찾고, 없으면 brand 풀에서 find
  const kakaoTpl = kakaoTemplateList.find((t) => t.templtCode === templateCode);
  const brandTpl = !kakaoTpl
    ? brandTemplateList.find((t) => t.templateCode === templateCode)
    : undefined;

  const tplName = kakaoTpl?.templtName ?? brandTpl?.templtName;
  const tplContent = kakaoTpl?.templtContent;
  const buttons = kakaoTpl?.buttons;

  return (
    <div>
      <button
        type="button"
        className="btn btn-link p-0 text-decoration-none"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        <code className="me-5px">{templateCode}</code>
        <span className="small">{open ? '▲' : '▼'}</span>
      </button>
      {open && (kakaoTpl || brandTpl) && (
        <div className="mt-5px p-10px bg-light rounded small">
          {tplName && <div className="fw-bold mb-5px">{tplName}</div>}
          {tplContent && (
            <pre
              className="text-muted mb-0"
              style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}
            >
              {tplContent}
            </pre>
          )}
          {buttons && buttons.length > 0 && (
            <div className="mt-5px">
              <span className="fw-bold me-5px">버튼:</span>
              {buttons.map((b, i) => (
                <span key={i} className="badge bg-info me-2px">
                  {b.name}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const KakaoMatchTable = ({ franchiseId, rows }: KakaoMatchTableProps) => {
  const { handleModal } = useModal();
  const { data: kakaoTemplateList = [] } = useGetKakaoTemplateList();
  const { data: brandTemplateList = [] } = usePostBrandTemplateList();
  const { mutate: toggleSendYn } = usePostKakaoTemplateMatchSendYn();

  const openSelectModal = (row: GetKakaoTemplatesMatchFormItem) => {
    if (!franchiseId) return;
    // B(생일)는 브랜드 메시지 템플릿 선택 모달
    const isBrand = row.smsType === 'B';
    handleModal({
      isOpen: true,
      title: isBrand ? '브랜드 메시지 템플릿 선택' : '알림톡 템플릿 선택',
      className: 'my_modal',
      modalSize: 'xl',
      contents: isBrand ? (
        <BrandTemplateSelectBody
          franchiseId={franchiseId}
          smsType={row.smsType}
          smsTypeDescription={row.smsTypeDescription}
          currentCode={row.templateCode}
          depth={2}
        />
      ) : (
        <KakaoTemplateSelectBody
          franchiseId={franchiseId}
          smsType={row.smsType}
          smsTypeDescription={row.smsTypeDescription}
          currentCode={row.templateCode}
          depth={2}
        />
      ),
      type: '',
      depth: 2,
    });
  };

  const handleSendYnToggle = (row: GetKakaoTemplatesMatchFormItem) => {
    if (!franchiseId || !row.templateCode) return;
    const next = row.kakaoSendYn === 'Y' ? 'N' : 'Y';
    toggleSendYn({
      franchiseId,
      smsType: row.smsType,
      kakaoSendYn: next,
    });
  };

  const columns = [
    {
      key: 'smsTypeDescription',
      width: '20%',
      title: '구분',
      className: 'text-center',
      render: (value: string) => value ?? '-',
    },
    {
      key: 'templateCode',
      title: '템플릿',
      render: (value: string | null) => (
        <TemplateCell
          templateCode={value}
          kakaoTemplateList={kakaoTemplateList}
          brandTemplateList={brandTemplateList}
        />
      ),
    },
    {
      key: 'kakaoSendYn',
      title: '발송',
      width: '140px',
      className: 'text-center',
      render: (_value: string | null, row: GetKakaoTemplatesMatchFormItem) => {
        // 매칭된 템플릿이 없으면 토글 비활성화 (SmsList.tsx 의 disable={toggle === null} 패턴)
        const enabled = row.templateCode != null;
        const toggleValue =
          row.kakaoSendYn == null ? null : row.kakaoSendYn === 'Y';
        return (
          <div className="d-flex justify-content-center">
            <Toggle
              value={toggleValue}
              disable={!enabled || toggleValue == null}
              onChange={() => handleSendYnToggle(row)}
            />
          </div>
        );
      },
    },
    {
      key: 'action',
      title: '관리',
      width: '140px',
      className: 'text-center',
      sortable: false, // 액션 컬럼은 정렬 비활성
      render: (_value: any, row: GetKakaoTemplatesMatchFormItem) => (
        <div className="d-flex justify-content-center">
          <button
            type="button"
            className="btn btn-outline-primary btn_sm"
            onClick={() => openSelectModal(row)}
          >
            템플릿 선택
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="table_scroll mb-25px">
      <GenericTable<GetKakaoTemplatesMatchFormItem>
        columns={columns}
        data={rows}
        sorting={true}
        emptyTrMsg={
          franchiseId ? '데이터가 없습니다.' : '가맹점을 먼저 선택해주세요.'
        }
      />
    </div>
  );
};

export default KakaoMatchTable;
