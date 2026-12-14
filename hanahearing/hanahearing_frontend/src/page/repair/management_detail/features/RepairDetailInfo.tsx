import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { GetRepairIdForm } from '../../interface/management_detail';
import usePrintRepairDeliver from '../hooks/usePrintRepairDeliver';
import usePrintRepairReceipt from '../hooks/usePrintRepairReceipt';
import EditorView from '../../../../common/component/editor/EditorView';
import React from 'react';

const RepairDetailInfo = ({
  getRepairId,
}: {
  getRepairId: GetRepairIdForm;
}) => {
  const { goToNavigation } = useGoToNavigation();
  const handleList = () => goToNavigation('repair/management', {}, true);
  const handleCustomer = () =>
    goToNavigation(`customer/management/${getRepairId?.customerId}`, {}, true);

  const { mutate: mutatePrintDeliver } = usePrintRepairDeliver();
  const handleDeliverPrint = () => {
    getRepairId && mutatePrintDeliver(getRepairId);
  };

  const { mutate: mutatePrintReceipt } = usePrintRepairReceipt();
  const handleReceiptPrint = () => {
    getRepairId && mutatePrintReceipt(getRepairId);
  };

  const hasSymptoms =
    !!getRepairId?.productSymptomsAidStatusName ||
    !!getRepairId?.productSymptomsSoundQualityName ||
    !!getRepairId?.productSymptomsFunctionName;

  const hasExtraSymptoms =
    !!getRepairId?.productSymptomsShellStatusName ||
    !!getRepairId?.productSymptomsConsultationName;

  const hasShellRework =
    !!getRepairId?.shellReworkColorName ||
    !!getRepairId?.shellReworkSideName ||
    !!getRepairId?.shellReworkOptionName;
  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-center justify-content-between">
          <h3 className="card_heading">
            상세내용 -{' '}
            <>
              {getRepairId &&
              getRepairId.hearingAidInfo &&
              getRepairId.hearingAidInfo.productDetailData
                ? getRepairId.hearingAidInfo.productDetailData.productDetailData
                  ? getRepairId.hearingAidInfo.productDetailData
                      .productDetailData.productName
                  : (getRepairId.hearingAidInfo.productDetailData as any)
                      .productName
                : ''}
            </>
          </h3>
        </div>

        <div className="table_scroll mt-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '25%' }} />
              <col style={{ width: '25%' }} />
              <col style={{ width: '25%' }} />
            </colgroup>
            <thead>
              <tr>
                <th>제품증상</th>
                <th>수리내용</th>
                <th>참고</th>
              </tr>
            </thead>
            <tbody>
              <tr className="h-247px">
                <td className="valign-top">
                  <ul className="mt-12px">
                    {hasSymptoms ? (
                      <>
                        {getRepairId.productSymptomsAidStatusName && (
                          <li>
                            보청기 상태
                            {getRepairId.productSymptomsAidStatusName
                              .split(', ')
                              .map((item, index) => (
                                <span key={index}>
                                  <br /> - {item}
                                </span>
                              ))}
                          </li>
                        )}

                        {getRepairId.productSymptomsSoundQualityName && (
                          <li>
                            음질
                            {getRepairId.productSymptomsSoundQualityName
                              .split(', ')
                              .map((item, index) => (
                                <span key={index}>
                                  <br /> - {item}
                                </span>
                              ))}
                          </li>
                        )}

                        {getRepairId.productSymptomsFunctionName && (
                          <li>
                            기능
                            {getRepairId.productSymptomsFunctionName
                              .split(', ')
                              .map((item, index) => (
                                <span key={index}>
                                  <br /> - {item}
                                </span>
                              ))}
                          </li>
                        )}

                        {hasExtraSymptoms && (
                          <>
                            {getRepairId.productSymptomsShellStatusName && (
                              <li>
                                쉘상태
                                {getRepairId.productSymptomsShellStatusName
                                  .split(', ')
                                  .map((item, index) => (
                                    <span key={index}>
                                      <br /> - {item}
                                    </span>
                                  ))}
                              </li>
                            )}

                            {getRepairId.productSymptomsConsultationName && (
                              <li>
                                상담요청
                                {getRepairId.productSymptomsConsultationName
                                  .split(', ')
                                  .map((item, index) => (
                                    <span key={index}>
                                      <br /> - {item}
                                    </span>
                                  ))}
                              </li>
                            )}
                          </>
                        )}
                      </>
                    ) : (
                      <li>항목이 없습니다</li>
                    )}
                  </ul>
                </td>
                <td className="valign-top">
                  <ul className="mt-12px">
                    {hasShellRework && (
                      <>
                        {getRepairId.shellReworkColorName && (
                          <li>컬러 : {getRepairId.shellReworkColorName}</li>
                        )}
                        {getRepairId.shellReworkSideName && (
                          <li>방향 교체 : {getRepairId.shellReworkSideName}</li>
                        )}
                        {getRepairId.shellReworkOptionName && (
                          <li>
                            제조사별 기본옵션들 추가 :{' '}
                            {getRepairId.shellReworkOptionName}
                          </li>
                        )}
                      </>
                    )}
                    {getRepairId?.content && <li>{getRepairId.content}</li>}
                    {!hasShellRework && !getRepairId?.content && (
                      <li>항목이 없습니다</li>
                    )}
                  </ul>
                </td>
                <td className="valign-top">
                  <div className="py-10px">
                    <EditorView content={getRepairId?.remark ?? '-'} />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="d-flex align-items-start justify-content-between mt-20px">
          <div className="w-100 d-flex align-items-center">
            <button
              className="btn btn-light color-3 w-90px btn_md"
              onClick={handleList}
            >
              목록
            </button>
            <button
              className="btn btn-success color-2 w-80px btn_md ms-5px"
              onClick={handleCustomer}
            >
              고객정보
            </button>
          </div>
          <div className="w-100 d-flex align-items-center justify-content-end">
            {getRepairId?.delivered && (
              <>
                <button
                  className="btn btn-primary color-3 w-125px btn_md ms-5px"
                  onClick={handleDeliverPrint}
                >
                  인도완료증 출력
                </button>
                <button
                  className="btn btn-success color-4 w-100px btn_md ms-5px"
                  onClick={handleReceiptPrint}
                >
                  접수증 출력
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RepairDetailInfo;
