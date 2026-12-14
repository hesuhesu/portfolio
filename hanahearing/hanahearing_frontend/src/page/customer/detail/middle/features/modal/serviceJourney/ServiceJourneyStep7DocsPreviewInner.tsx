import { useMemo, useState } from 'react';
import SaleContractPreviewInner from '../sale/SaleContractPreviewInner';
import useGetSaleDetail from '../../../../../../sales/detail/hooks/useGetSaleDetail';
import usePrintSaleContract from '../../../../../../sales/detail/hooks/usePrintSaleContract';
import usePrintSaleDeliver from '../../../../../../sales/detail/hooks/usePrintSaleDeliver';

export type DocsPreviewSaleOption = {
  saleId: number;
  saleDate?: string | null;
  saleStatus?: string | null;
};

type Props = {
  sales: DocsPreviewSaleOption[];
  initialSaleId?: number | null;
};

function saleStatusLabel(status?: string | null): string {
  switch (status) {
    case 'PAID':
      return '결제 완료';
    case 'INPROGRESS':
      return '결제 중';
    case 'PENDING':
      return '결제 전';
    case 'CANCELED':
      return '판매 취소';
    default:
      return status?.trim() || '상태 미정';
  }
}

function saleOptionLabel(s: DocsPreviewSaleOption): string {
  const date = s.saleDate?.trim() || '일시 없음';
  return `${date} · ${saleStatusLabel(s.saleStatus)} · 판매 #${s.saleId}`;
}

/** 스텝7 상세보기 — 판매카드 셀렉트 + 계약서(→완료증) 미리보기 + 서명 후 PDF 출력 */
export default function ServiceJourneyStep7DocsPreviewInner({
  sales,
  initialSaleId,
}: Props) {
  const options = useMemo(
    () =>
      (sales ?? []).filter(
        (s) => s.saleId != null && Number(s.saleId) > 0,
      ) as DocsPreviewSaleOption[],
    [sales],
  );

  const defaultSaleId = useMemo(() => {
    if (
      initialSaleId != null &&
      initialSaleId > 0 &&
      options.some((s) => s.saleId === initialSaleId)
    ) {
      return initialSaleId;
    }
    return options[0]?.saleId ?? null;
  }, [initialSaleId, options]);

  const [selectedSaleId, setSelectedSaleId] = useState<number | null>(
    defaultSaleId,
  );

  // options/initial이 바뀌면 선택값 보정
  const activeSaleId =
    selectedSaleId != null && options.some((s) => s.saleId === selectedSaleId)
      ? selectedSaleId
      : defaultSaleId;

  // 판매상세와 동일 — 인도서명(delivered) 후에만 계약서·완료증 PDF 출력
  const { data: saleDetail } = useGetSaleDetail(activeSaleId ?? 0, null);
  const basicData = saleDetail?.basicData ?? null;
  const canPrintDocs = !!basicData?.delivered && !!basicData?.saleId;
  const { mutate: mutatePrintContract } = usePrintSaleContract();
  const { mutate: mutatePrintDeliver } = usePrintSaleDeliver();

  if (options.length === 0 || activeSaleId == null) {
    return (
      <div className="px-15px py-24px color-555">
        미리볼 판매 문서가 없습니다.
      </div>
    );
  }

  return (
    <>
      {/* 모달 헤더와 본문 사이 여백 — 조회할 판매를 고르는 툴바 */}
      <div
        className="d-flex flex-wrap align-items-center gap-10px"
        style={{
          margin: '16px 15px 12px',
          padding: '12px 14px',
          border: '1px solid #e5e5e5',
          borderRadius: '6px',
          backgroundColor: '#f8f9fa',
        }}
      >
        <label
          className="mb-0 f-14 f-semibold color-222 text-nowrap"
          htmlFor="sj-docs-sale-select"
        >
          미리볼 판매
        </label>
        <select
          id="sj-docs-sale-select"
          className="form-select form-select-sm"
          style={{ minWidth: '280px', maxWidth: '100%', flex: '1 1 280px' }}
          value={activeSaleId}
          onChange={(e) => setSelectedSaleId(Number(e.target.value))}
          aria-label="계약서·완료증을 미리볼 판매 선택"
        >
          {options.map((s) => (
            <option key={s.saleId} value={s.saleId}>
              {saleOptionLabel(s)}
            </option>
          ))}
        </select>
        <span className="f-13 color-555">
          선택한 판매의 구매계약서·인도완료증을 확인합니다.
        </span>
        <div className="d-flex flex-wrap align-items-center gap-5px ms-auto">
          <button
            type="button"
            className="btn btn-success btn_sm"
            disabled={!canPrintDocs}
            title={
              canPrintDocs
                ? '판매계약서 PDF 다운로드'
                : '인도 서명 완료 후 출력할 수 있습니다'
            }
            onClick={() => basicData && mutatePrintContract(basicData)}
          >
            판매계약서 출력
          </button>
          <button
            type="button"
            className="btn btn-primary btn_sm"
            disabled={!canPrintDocs}
            title={
              canPrintDocs
                ? '인도완료증 PDF 다운로드'
                : '인도 서명 완료 후 출력할 수 있습니다'
            }
            onClick={() => basicData && mutatePrintDeliver(basicData)}
          >
            인도완료증 출력
          </button>
        </div>
      </div>
      {/* 이미 인도 서명한 건은 미리보기만 — 출력은 상단 버튼, 서명하기 숨김 */}
      <SaleContractPreviewInner
        saleId={activeSaleId}
        allowSign={!canPrintDocs}
      />
    </>
  );
}
