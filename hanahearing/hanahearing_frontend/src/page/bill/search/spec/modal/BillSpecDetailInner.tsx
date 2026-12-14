import { useAtomValue } from 'jotai';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { useModal } from '../../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../../common/state';
import { LoadingWrapper } from '../../../../../common/wrapper/LoadingWrapper';
import { BillSpecListElementType } from '../../../interface/search';
import { useGetBillSpecDetail } from '../../hooks/useGetBillSpecDetail';
import useGetBillSpecExcel from '../../hooks/useGetBillSpecExcel';
import useGetBillSpecExcel2 from '../../hooks/useGetBillSpecExcel2';
import { usePostTradeStatmentTradeStatementIdIssueTaxInvoice } from '../../hooks/usePostTradeStatmentTradeStatementIdIssueTaxInvoice';
import { usePostTradeStatmentTradeStatementIdIssueTaxInvoiceCancel } from '../../hooks/usePostTradeStatmentTradeStatementIdIssueTaxInvoiceCancel';
import { useQueryClient } from '@tanstack/react-query';

interface Props {
  data: BillSpecListElementType;
  closeModal: () => any;
}

export default function BillSpecDetailInner({ data, closeModal }: Props) {
  const qc = useQueryClient();
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();

  // 청구서 목록
  const { data: billSpecDetailApiData } = useGetBillSpecDetail(
    data.tradeStatementId,
  );
  const billSpecDetail = billSpecDetailApiData ?? [];

  const l: any[] = qc.getQueriesData({ queryKey: ['getBillSpecList'] }) ?? [];
  const list = l?.[0]?.[1]?.data?.result?.list;
  const issueFlag =
    list?.find((item: any) => item.tradeStatementId == data.tradeStatementId)
      ?.issuedFlag ?? data.issuedFlag;

  // 출력 callback
  const { downloadFile: downloadPdfFile } = useGetBillSpecExcel();
  const { downloadFile: downloadExcelFile } = useGetBillSpecExcel2();
  const { mutate: postTradeStatmentTradeStatementIdIssueTaxInvoice } =
    usePostTradeStatmentTradeStatementIdIssueTaxInvoice();
  const { mutate: postTradeStatmentTradeStatementIdIssueTaxInvoiceCancel } =
    usePostTradeStatmentTradeStatementIdIssueTaxInvoiceCancel();

  const btnPdfDownload = () =>
    downloadPdfFile({ id: data.tradeStatementId, title: data.title });

  const btnExcelDownload = () =>
    downloadExcelFile({ id: data.tradeStatementId, title: data.title });

  const [page, setPage] = useState<number>(0);
  const btnPage = (i: number) => {
    setPage(page + i);
  };

  const handleIssueTaxInvoice = () => {
    handleModal({
      isOpen: true,
      title: '알림',
      contents: '세금계산서를 발행하시겠습니까?',
      type: 'warning',
      depth: 2,
      callback: () => {
        postTradeStatmentTradeStatementIdIssueTaxInvoice(
          data?.tradeStatementId,
        );
        // handleModal({
        //   isOpen: true,
        //   title: '알림',
        //   contents:
        //     '주석 처리 진행했습니다. 해제 요청 후 적용 시 정상 실행됩니다.',
        //   type: 'confirm',
        //   depth: 3,
        // });
      },
    });
  };

  const handleIssueTaxInvoiceCancel = () => {
    handleModal({
      isOpen: true,
      title: '알림',
      contents: '세금계산서 발행을 취소하시겠습니까?',
      type: 'warning',
      depth: 2,
      callback: () => {
        postTradeStatmentTradeStatementIdIssueTaxInvoiceCancel(
          data?.tradeStatementId,
        );
      },
    });
  };

  return (
    <>
      <div className="overflow-y-scroll">
        <Modal.Body>
          <div className="card card_bill card_bill_mh_0">
            <LoadingWrapper isLoading={billSpecDetail?.length === 0}>
              <div className="card-body">
                <img
                  src={`data:image/png;base64, ${billSpecDetail?.at(page)}`}
                  alt=""
                  width={'100%'}
                />
              </div>
            </LoadingWrapper>
          </div>
        </Modal.Body>
      </div>
      <Modal.Footer>
        <div className="d-flex justify-content-between w-100">
          <div className="d-flex">
            <button
              className="btn btn-primary btn_sm w-60px"
              onClick={() => btnPage(-1)}
              disabled={page === 0}
            >
              이전장
            </button>
            <button
              className="btn btn-primary btn_sm w-60px ms-5px"
              onClick={() => btnPage(1)}
              disabled={page === billSpecDetail.length - 1}
            >
              다음장
            </button>
          </div>
          <div className="d-flex">
            {issueFlag === 'N' && jwt?.franchiseIds?.includes('9999') && (
              <button
                className="btn btn-warning btn_sm w-120px ms-5px"
                onClick={handleIssueTaxInvoice}
              >
                세금 계산서 발행
              </button>
            )}
            {issueFlag === 'Y' && jwt?.franchiseIds?.includes('9999') && (
              <button
                className="btn btn-warning btn_sm w-150px ms-5px"
                onClick={handleIssueTaxInvoiceCancel}
              >
                세금 계산서 발행 취소
              </button>
            )}
            <button
              className="btn btn-success btn_sm w-120px ms-5px"
              onClick={btnExcelDownload}
            >
              Excel 다운로드
            </button>
            <button
              className="btn btn-primary color-4 btn_sm w-120px ms-5px"
              onClick={btnPdfDownload}
            >
              PDF 다운로드
            </button>
          </div>
        </div>
      </Modal.Footer>
    </>
  );
}
