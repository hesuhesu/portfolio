import dayjs from 'dayjs';
import { useModal } from '../../../../../../common/hooks/useModal';
import { formatNumberWithCommas } from '../../../../../../common/utils/formatNumberWithComas';
import { useDeleteCustomerCustomerHearingAidCustomerHearingAidId } from '../hooks/useDeleteCustomerCustomerHearingAidCustomerHearingAidId';
import { usePostCustomerCustomerHearingAidCustomerHearingAidId } from '../hooks/usePostCustomerCustomerHearingAidCustomerHearingAidId';
import { CustomerHearingAid } from '../interface';
import DetailAidModal from '../mod/DetailAidModal';
import RegisterAidModal from '../mod/RegisterAidModal';

/** 체험 판매 건이 customer_hearing_aid에도 있으면 experience 목록과 중복 표시되므로 매칭 키 */
const toExperiencePossessionKey = (item: CustomerHearingAid) =>
  item.experienceId != null
    ? `${item.experienceId}:${item.productId}:${item.side ?? ''}`
    : null;

const HavingHearingAid = ({
  customerId,
  customerHearingAidList,
  customerExperienceHearingAidList,
  previewUrls,
}: {
  customerId: number;
  customerHearingAidList: CustomerHearingAid[];
  customerExperienceHearingAidList: CustomerHearingAid[];
  previewUrls: Record<number, string>;
}) => {
  // 판매된 체험 보청기 — customer_hearing_aid에 없을 때만 fallback 표시
  const ownedExperienceKeys = new Set(
    (customerHearingAidList ?? [])
      .map(toExperiencePossessionKey)
      .filter((key): key is string => key != null),
  );
  const soldExperienceHearingAidList = (customerExperienceHearingAidList ?? [])
    .filter((x) => !!x.saleDate)
    .filter((x) => {
      const key = toExperiencePossessionKey(x);
      return key == null || !ownedExperienceKeys.has(key);
    });

  const { handleModal } = useModal();
  const { mutate: deleteCustomerCustomerHearingAidCustomerHearingAidId } =
    useDeleteCustomerCustomerHearingAidCustomerHearingAidId(); // 보청기 삭제
  const { mutate: postCustomerCustomerHearingAidCustomerHearingAidId } =
    usePostCustomerCustomerHearingAidCustomerHearingAidId(); // 보청기 정보 수정

  const handleRegisterAidModal = () => {
    // 보청기 등록
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal',
      modalSize: 'md',
      contents: <RegisterAidModal useFlag={false} customerId={customerId} />,
      type: '',
      depth: 1,
    });
  };

  const handleStatusModifyModal = (item: CustomerHearingAid) => {
    // 보청기 상태 수정 (보유 보청기만 가능, customerHearingAidId 필수)
    if (item.customerHearingAidId == null) return;
    handleModal({
      isOpen: true,
      contents: '보청기 상태를 사용중인 보청기로 변경하시겠습니까?',
      type: 'warning',
      callback: () => {
        postCustomerCustomerHearingAidCustomerHearingAidId({
          ...item,
          customerHearingAidId: item.customerHearingAidId ?? null,
          useFlag: true,
        });
      },
      depth: 1,
    });
  };

  const handleDetailModal = (item: CustomerHearingAid) => {
    // 보청기 상세보기
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal',
      modalSize: 'md',
      contents: (
        <DetailAidModal
          useFlag={false}
          customerId={item.customerId}
          item={item}
        />
      ),
      type: '',
      depth: 1,
    });
  };

  const handleDeleteAidModal = (id: number) => {
    // 보청기 삭제
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'modal_alert',
      title: '확인',
      contents: '선택한 보청기를 삭제하시겠습니까?',
      type: 'warning',
      callback: () => {
        deleteCustomerCustomerHearingAidCustomerHearingAidId(id);
      },
    });
  };

  return (
    <>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <div className="card_heading">보유중인 보청기</div>
          <div className="myaccordion_toolbar">
            <button
              className="btn btn-light color-3 w-40px btn_xs"
              onClick={handleRegisterAidModal}
            >
              +
            </button>
            {/* <button className="btn btn-default p-0 ms-10px">
              <img
                className="m-0"
                src={
                  process.env.PUBLIC_URL +
                  '/assets/icons/myaccordion_btn_up.png'
                }
                alt=""
              />
            </button> */}
          </div>
        </div>
        <>
          {customerHearingAidList?.length > 0 &&
            customerHearingAidList.some(
              (hearingAid) => !hearingAid?.useFlag,
            ) && (
              <div className="myaccordion_content">
                {customerHearingAidList?.map((hearingAid) => {
                  if (hearingAid?.useFlag) return null;
                  const aidKey =
                    hearingAid.customerHearingAidId ??
                    hearingAid.experienceDetailId;
                  return (
                    <>
                      <div
                        className={`myaccordion_box ${hearingAid?.side === 'Rt' && 'red'} mb-10px`}
                        role="button"
                        key={aidKey}
                        style={{ position: 'relative' }}
                        onClick={() => {
                          handleStatusModifyModal(hearingAid);
                        }}
                      >
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_edit_phone.png'
                          }
                          alt=""
                          style={{
                            position: 'absolute',
                            top: '10px',
                            right: '35px',
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDetailModal(hearingAid);
                          }}
                        />
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/btn_del_send2.png'
                          }
                          alt=""
                          onClick={(e) => {
                            e.stopPropagation();
                            if (hearingAid.customerHearingAidId != null)
                              handleDeleteAidModal(
                                hearingAid.customerHearingAidId,
                              );
                          }}
                          style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            width: '18px',
                            height: '18px',
                          }}
                        />
                        <div className="myaccordion_boxtop">
                          {aidKey != null && previewUrls[aidKey] ? (
                            <img src={previewUrls[aidKey]} alt="" />
                          ) : (
                            <div
                              style={{
                                width: '76px',
                                height: '36px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: '#f0f0f0',
                                fontSize: '10px',
                                color: '#888',
                              }}
                            >
                              이미지 없음
                            </div>
                          )}
                          <div>
                            <div className="line1">
                              {
                                hearingAid?.productDetailData?.productDetailData
                                  ?.manufacturerName
                              }{' '}
                              {
                                hearingAid?.productDetailData?.productDetailData
                                  ?.productName
                              }{' '}
                              <span
                                className={
                                  hearingAid?.productDetailData
                                    ?.productDetailData?.hearingAidTypeName ===
                                  'CIC'
                                    ? 'red'
                                    : undefined
                                }
                              >
                                {hearingAid?.productDetailData
                                  ?.productDetailData?.hearingAidTypeName ??
                                  '-'}
                              </span>
                            </div>
                            <div
                              className="line2"
                              style={{
                                color:
                                  hearingAid?.side === 'Rt'
                                    ? '#ee5454'
                                    : '#0163a1',
                              }}
                            >
                              {hearingAid?.productDetailData?.productDetailData
                                ?.hearingAidTypeName
                                ? hearingAid?.productDetailData
                                    ?.productDetailData?.hearingAidTypeName
                                : '-'}
                              :
                              {hearingAid?.serialNumber
                                ? hearingAid?.serialNumber
                                : '-'}
                              (
                              {hearingAid?.productDetailData?.productDetailData
                                ?.batteryName
                                ? hearingAid?.productDetailData
                                    ?.productDetailData?.batteryName
                                : 'R'}
                              )
                              {/* {hearingAid?.productDetailData?.productDetailData
                              ?.chargingType === 'BA'
                              ? '배터리형'
                              : hearingAid?.productDetailData?.productDetailData
                                    ?.chargingType === 'CH'
                                ? '충전형'
                                : ''} */}
                            </div>
                          </div>
                        </div>
                        <div className="myaccordion_boxbtm">
                          <div className="line">
                            보증
                            <span>
                              {hearingAid?.productDetailData?.productDetailData
                                ?.warrantyPeriod ?? '- '}
                              개월
                            </span>
                          </div>
                          <div className="line">
                            판매
                            <span>
                              {hearingAid?.productDetailData?.productDetailData
                                ?.saleDate
                                ? dayjs(
                                    hearingAid?.productDetailData
                                      ?.productDetailData?.saleDate,
                                  ).format('YYYY년 MM월 DD일')
                                : '-'}
                              (
                              {hearingAid?.productDetailData?.productDetailData
                                ?.salePrice
                                ? formatNumberWithCommas(
                                    hearingAid?.productDetailData
                                      ?.productDetailData?.salePrice ?? null,
                                  )
                                : '-'}
                              )
                            </span>
                          </div>
                          <div className="line">
                            {' '}
                            {hearingAid?.productDetailData?.productDetailData
                              ?.chargingType === 'BA'
                              ? '배터리형'
                              : hearingAid?.productDetailData?.productDetailData
                                    ?.chargingType === 'CH'
                                ? '충전형'
                                : ''}{' '}
                            {
                              hearingAid?.productDetailData?.productDetailData
                                ?.standardName
                            }
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })}
                {soldExperienceHearingAidList?.length > 0 &&
                  soldExperienceHearingAidList?.map((hearingAid) => {
                    if (hearingAid?.useFlag) return null;
                    const aidKey =
                      hearingAid.customerHearingAidId ??
                      hearingAid.experienceDetailId;
                    return (
                      <>
                        <div
                          className={`myaccordion_box ${hearingAid?.side === 'Rt' && 'red'} mb-10px`}
                          role="button"
                          key={aidKey}
                          style={{ position: 'relative' }}
                          onClick={() => {
                            // handleStatusModifyModal(hearingAid);
                          }}
                        >
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/icon_edit_phone.png'
                            }
                            alt=""
                            style={{
                              position: 'absolute',
                              top: '10px',
                              right: '10px',
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDetailModal(hearingAid);
                            }}
                          />
                          {/* <img
                      className="m-0"
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/btn_del_send2.png'
                      }
                      alt=""
                      onClick={(e) => {
                        e.stopPropagation();
                        // handleDeleteAidModal(hearingAid.customerHearingAidId);
                      }}
                      style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        width: '18px',
                        height: '18px',
                      }}
                    /> */}
                          <div className="myaccordion_boxtop">
                            {aidKey != null && previewUrls[aidKey] ? (
                              <img src={previewUrls[aidKey]} alt="" />
                            ) : (
                              <div
                                style={{
                                  width: '76px',
                                  height: '36px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  backgroundColor: '#f0f0f0',
                                  fontSize: '10px',
                                  color: '#888',
                                }}
                              >
                                이미지 없음
                              </div>
                            )}
                            <div>
                              <div className="line1">
                                {
                                  hearingAid?.productDetailData
                                    ?.productDetailData?.manufacturerName
                                }{' '}
                                {
                                  hearingAid?.productDetailData
                                    ?.productDetailData?.productName
                                }{' '}
                                <span
                                  className={
                                    hearingAid?.productDetailData
                                      ?.productDetailData
                                      ?.hearingAidTypeName === 'CIC'
                                      ? 'red'
                                      : undefined
                                  }
                                >
                                  {hearingAid?.productDetailData
                                    ?.productDetailData?.hearingAidTypeName ??
                                    '-'}
                                </span>
                              </div>
                              <div
                                className="line2"
                                style={{
                                  color:
                                    hearingAid?.side === 'Rt'
                                      ? '#ee5454'
                                      : '#0163a1',
                                }}
                              >
                                {hearingAid?.productDetailData
                                  ?.productDetailData?.hearingAidTypeName
                                  ? hearingAid?.productDetailData
                                      ?.productDetailData?.hearingAidTypeName
                                  : '-'}
                                :
                                {hearingAid?.serialNumber
                                  ? hearingAid?.serialNumber
                                  : '-'}
                                (
                                {hearingAid?.productDetailData
                                  ?.productDetailData?.batteryName
                                  ? hearingAid?.productDetailData
                                      ?.productDetailData?.batteryName
                                  : 'R'}
                                )
                                {/* {hearingAid?.productDetailData?.productDetailData
                                    ?.chargingType === 'BA'
                                    ? '배터리형'
                                    : hearingAid?.productDetailData?.productDetailData
                                          ?.chargingType === 'CH'
                                      ? '충전형'
                                      : ''} */}
                              </div>
                            </div>
                          </div>
                          <div className="myaccordion_boxbtm">
                            <div className="line">
                              보증
                              <span>
                                {hearingAid?.warrantyPeriod ?? '- '}
                                개월
                              </span>
                            </div>
                            <div className="line">
                              판매
                              <span>
                                {hearingAid?.saleDate
                                  ? dayjs(hearingAid?.saleDate).format(
                                      'YYYY년 MM월 DD일',
                                    )
                                  : '-'}
                                (
                                {hearingAid?.salePrice
                                  ? formatNumberWithCommas(
                                      hearingAid?.salePrice ?? null,
                                    )
                                  : '-'}
                                )
                              </span>
                            </div>
                            <div className="line">
                              {' '}
                              {hearingAid?.productDetailData?.productDetailData
                                ?.chargingType === 'BA'
                                ? '배터리형'
                                : hearingAid?.productDetailData
                                      ?.productDetailData?.chargingType === 'CH'
                                  ? '충전형'
                                  : ''}{' '}
                              {
                                hearingAid?.productDetailData?.productDetailData
                                  ?.standardName
                              }
                            </div>
                          </div>
                        </div>
                      </>
                    );
                  })}
              </div>
            )}
        </>
      </div>
    </>
  );
};

export default HavingHearingAid;
