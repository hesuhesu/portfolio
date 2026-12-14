import Modal from 'react-bootstrap/Modal';
import useGetTaxInvoiceDetail from '../../hooks/useGetTaxInvoiceDetail';
import {
  defaultTaxDetailMap,
  defaultTaxDetailSearchParam,
  TaxDetailSearchParamType,
  TaxDetailTradeLineType,
  TaxSearchElementType,
} from '../../../interface';
import useGetTaxInvoiceDetailItem from '../../hooks/useGetTaxInvoiceDetailItem';
import { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai/index';
import { franchiseIdAtom } from '../../../../../common/state';
import EmptyTr from '../../../../../common/component/EmptyTr';
import dayjs from 'dayjs';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';

interface Props {
  item: TaxSearchElementType; // 상세보기 클릭한 행
  franchiseId: string | null; // 클릭한 행/목록의 가맹점 ID (상세 API 파라미터용)
}

export default function TaxDetailInner({ item, franchiseId }: Props) {
  // const franchiseId = String(useAtomValue(franchiseIdAtom)) ?? '0';

  // 상세 조회 파라미터
  const [searchParam, setSearchParam] = useState<TaxDetailSearchParamType>(
    defaultTaxDetailSearchParam,
  );

  // 상세 정보
  const { data: taxDetailApiData } = useGetTaxInvoiceDetail(searchParam);
  const taxDetail = taxDetailApiData ?? defaultTaxDetailMap;

  // 상세 품목
  const { data: taxDetailItemApiData } =
    useGetTaxInvoiceDetailItem(searchParam);
  const taxDetailItem = taxDetailItemApiData ?? [];

  // 품목 클릭 callback
  const clickItemRow = (day: string) => {
    setSearchParam({ ...searchParam, writeDate: day });
  };

  // franchiseId, item -> 검색 필터 파라미터에 세팅
  useEffect(() => {
    let value = searchParam;

    if (franchiseId != null && franchiseId !== '-1') {
      value = { ...value, franchiseId: String(franchiseId) };
    }

    if (item) {
      value = { ...value, ntssendKey: item.ntssendKey };
    }

    setSearchParam(value);
  }, [franchiseId, item]);

  // 모달 닫을 때 초기화
  useEffect(() => {
    return () => setSearchParam(defaultTaxDetailSearchParam);
  }, []);

  return (
    <Modal.Body>
      <div className="d-flex gap-15px mb-20px">
        <div className="w-50">
          <h3 className="card_heading mb-20px">공급자</h3>
          <table className="table table-bordered my_table table_detail mw-unset">
            <colgroup>
              <col style={{ width: '130px' }} />
              <col style={{ width: '24.8%' }} />
              <col style={{ width: '130px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>등록번호</th>
                <td>{taxDetail.invoicerParty.corpNum}</td>
                <th>종사업장번호</th>
                <td>{taxDetail.invoicerParty.taxRegID}</td>
              </tr>
              <tr>
                <th>상호</th>
                <td>{taxDetail.invoicerParty.corpName}</td>
                <th>번호</th>
                <td>{taxDetail.invoicerParty.tel}</td>
              </tr>
              <tr>
                <th>주소</th>
                <td colSpan={3}>{taxDetail.invoicerParty.addr}</td>
              </tr>
              <tr>
                <th>업태</th>
                <td>{taxDetail.invoicerParty.bizType}</td>
                <th>종목</th>
                <td>{taxDetail.invoicerParty.bizClass}</td>
              </tr>
              <tr>
                <th>이메일</th>
                <td colSpan={3}>{taxDetail.invoicerParty.email}</td>
              </tr>
              <tr>
                <th>담당자</th>
                <td colSpan={3}>{taxDetail.invoicerParty.contactName}</td>
              </tr>
              <tr>
                <th>연락처</th>
                <td colSpan={3}>{taxDetail.invoicerParty.hp}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="w-50">
          <h3 className="card_heading mb-20px">공급 받는자</h3>
          <table className="table table-bordered my_table table_detail mw-unset">
            <colgroup>
              <col style={{ width: '130px' }} />
              <col style={{ width: '24.8%' }} />
              <col style={{ width: '130px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>등록번호</th>
                <td>{taxDetail.invoiceeParty.corpNum}</td>
                <th>종사업장번호</th>
                <td>{taxDetail.invoiceeParty.taxRegID}</td>
              </tr>
              <tr>
                <th>상호</th>
                <td>{taxDetail.invoiceeParty.corpName}</td>
                <th>번호</th>
                <td>{taxDetail.invoiceeParty.tel}</td>
              </tr>
              <tr>
                <th>주소</th>
                <td colSpan={3}>{taxDetail.invoiceeParty.addr}</td>
              </tr>
              <tr>
                <th>업태</th>
                <td>{taxDetail.invoiceeParty.bizType}</td>
                <th>종목</th>
                <td>{taxDetail.invoiceeParty.bizClass}</td>
              </tr>
              <tr>
                <th>이메일</th>
                <td colSpan={3}>{taxDetail.invoiceeParty.email}</td>
              </tr>
              <tr>
                <th>담당자</th>
                <td colSpan={3}>{taxDetail.invoiceeParty.contactName}</td>
              </tr>
              <tr>
                <th>연락처</th>
                <td colSpan={3}>{taxDetail.invoiceeParty.hp}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <table className="table table-bordered my_table mw-unset mb-20px">
        <colgroup>
          <col style={{ width: '180px' }} />
          <col style={{ width: '180px' }} />
          <col style={{ width: '180px' }} />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th>작성일자</th>
            <th>공급가액(원)</th>
            <th>세액(원)</th>
            <th>비고</th>
          </tr>
        </thead>
        <tbody>
          {taxDetail.taxInvoiceTradeLineItems.taxInvoiceTradeLineItem.length ===
          0 ? (
            <EmptyTr />
          ) : (
            <tr
              className={`pointer ${searchParam.writeDate === dayjs(taxDetail.writeDate).format('YYYY.MM.DD') ? 'grey' : ''}`}
              onClick={() =>
                clickItemRow(dayjs(taxDetail.writeDate).format('YYYY.MM.DD'))
              }
            >
              <td className="text-center">
                {dayjs(taxDetail.writeDate).isValid() &&
                  dayjs(taxDetail.writeDate).format('YYYY.MM.DD')}
              </td>
              <td className="text-end">
                <DisplayNumber value={taxDetail.totalAmount} />
              </td>
              <td className="text-end">
                <DisplayNumber value={taxDetail.taxTotal} />
              </td>
              <td className="text-center">-</td>
            </tr>
            // taxDetail.taxInvoiceTradeLineItems.taxInvoiceTradeLineItem.map(
            //   (item, idx) => (
            //     <tr
            //       className={`pointer ${searchParam.writeDate === item.purchaseExpiry ? 'grey' : ''}`}
            //       onClick={() => clickItemRow(item)}
            //     >
            //       <td className="text-center">
            //         {dayjs(item.purchaseExpiry).isValid() &&
            //           dayjs(item.purchaseExpiry).format('YYYY.MM.DD')}
            //       </td>
            //       <td className="text-end">
            //         <DisplayNumber value={item.amount} />
            //       </td>
            //       <td className="text-end">
            //         <DisplayNumber value={item.tax} />
            //       </td>
            //       <td>{item.description}</td>
            //     </tr>
            //   ),
            // )
          )}
        </tbody>
      </table>

      {taxDetailItem.length !== 0 && (
        <table className="table table-bordered my_table mw-unset">
          <colgroup>
            <col style={{ width: '140px' }} />
            <col />
            <col style={{ width: '90px' }} />
            <col style={{ width: '90px' }} />
            <col style={{ width: '140px' }} />
            <col style={{ width: '119px' }} />
            <col style={{ width: '119px' }} />
            <col style={{ width: '119px' }} />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th>날짜</th>
              <th>품목</th>
              <th>규격</th>
              <th>수량</th>
              <th>단가(원)</th>
              <th>공급가액(원)</th>
              <th>세액(원)</th>
              <th>비고</th>
            </tr>
          </thead>
          <tbody>
            {taxDetailItem.map((item, idx) => (
              <tr>
                <td className="text-center">
                  {dayjs(item.purchaseExpiry).isValid() &&
                    dayjs(item.purchaseExpiry).format('YYYY.MM.DD')}
                </td>
                <td>{item.name}</td>
                <td className="text-center">{item.information}</td>
                <td className="text-center">{item.chargeableUnit}</td>
                <td className="text-end">
                  <DisplayNumber value={item.unitPrice} />
                </td>
                <td className="text-end">
                  <DisplayNumber value={item.amount} />
                </td>
                <td className="text-end">
                  <DisplayNumber value={item.tax} />
                </td>
                <td>{item.description}</td>
              </tr>
            ))}
            <tr className="sum">
              <td colSpan={5} className="text-center f-15 f-semibold">
                합계
              </td>
              <td className="text-end">
                <DisplayNumber
                  value={taxDetailItem.reduce(
                    (acc, cur) => acc + Number(cur.amount),
                    0,
                  )}
                />
              </td>
              <td className="text-end">
                <DisplayNumber
                  value={taxDetailItem.reduce(
                    (acc, cur) => acc + Number(cur.tax),
                    0,
                  )}
                />
              </td>
              <td></td>
            </tr>
          </tbody>
        </table>
      )}
    </Modal.Body>
  );
}
