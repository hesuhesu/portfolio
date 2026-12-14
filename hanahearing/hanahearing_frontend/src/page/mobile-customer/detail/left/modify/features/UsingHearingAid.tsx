import { useFieldArray, useFormContext } from 'react-hook-form';
import { PostCustomerCustomerIdApiForm } from '../interface';
import { useModal } from '../../../../../../common/hooks/useModal';
import { useEffect } from 'react';
import { formatNumberWithCommas } from '../../../../../../common/utils/formatNumberWithComas';
import dayjs from 'dayjs';

const UsingHearingAid = ({
  previewUrls,
}: {
  previewUrls: Record<number, string>;
}) => {
  const { handleModal } = useModal();
  const { register, setValue, getValues, control } =
    useFormContext<PostCustomerCustomerIdApiForm>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'customerHearingAidList',
  });

  // const handleRegisterAidModal = () => {
  //   handleModal({
  //     isOpen: true,
  //     noHeader: true,
  //     className: 'my_modal',
  //     modalSize: 'md',
  //     contents: (
  //       <RegisterAidModal
  //         append={append}
  //         useFlag={true}
  //         customerId={Number(getValues('customerId'))}
  //       />
  //     ),
  //     type: '',
  //     depth: 1,
  //   });
  // };

  // const handleDetailModal = (item: any) => {
  //   handleModal({
  //     isOpen: true,
  //     noHeader: true,
  //     className: 'my_modal',
  //     modalSize: 'md',
  //     contents: (
  //       <DetailAidModal
  //         useFlag={true}
  //         customerId={Number(getValues('customerId'))}
  //         item={item}
  //       />
  //     ),
  //     type: '',
  //     depth: 1,
  //   });
  // };

  // const handleDeleteAidModal = (index: number) => {
  //   handleModal({
  //     isOpen: true,
  //     noHeader: true,
  //     className: 'modal_alert',
  //     contents: <DeleteHearingAidModal remove={() => remove(index)} />,
  //     type: '',
  //   });
  // };

  return (
    <>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <div className="card_heading">사용중인 보청기</div>
          <div className="myaccordion_toolbar">
            {/* <button
              className="btn btn-light color-3 w-54px btn_xs"
              onClick={handleRegisterAidModal}
            >
              추가
            </button> */}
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
        {fields.length > 0 &&
          fields.some((hearingAid) => hearingAid?.useFlag) && (
            <div className="myaccordion_content">
              {fields.map((item: any, index) => {
                if (!item.useFlag) return null;
                return (
                  <>
                    <div
                      className={`myaccordion_box ${item?.side === 'Rt' && 'red'} mb-10px`}
                      role="button"
                      key={item.customerHearingAidId}
                      // onClick={() => handleDetailModal(item)}
                    >
                      <div className="myaccordion_boxtop">
                        {previewUrls[item.customerHearingAidId] ? (
                          <img
                            src={previewUrls[item.customerHearingAidId]}
                            alt="없음"
                          />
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
                            {/** 보청기 제조사 */}
                            {
                              item?.productDetailData?.productDetailData
                                ?.manufacturerName
                            }{' '}
                            {/** 상품명 */}
                            {
                              item?.productDetailData?.productDetailData
                                ?.productName
                            }
                            {/** 옆 span */}
                            {item?.productDetailData?.productDetailData && (
                              <span
                                className={
                                  item?.productDetailData?.productDetailData
                                    ?.hearingAidTypeName === 'CIC'
                                    ? 'red'
                                    : undefined
                                }
                              >
                                {item?.productDetailData?.productDetailData
                                  ?.hearingAidTypeName ?? '-'}
                              </span>
                            )}
                          </div>
                          <div
                            className="line2"
                            style={{
                              color:
                                item?.side === 'Rt' ? '#ee5454' : '#0163a1',
                            }}
                          >
                            {/* {item?.productDetailData?.productDetailData
                              ?.hearingAidTypeName ?? '-'}
                            :
                            {item?.productDetailData?.productDetailData?.hearingAidOutputName?.join(
                              ',',
                            ) ?? '-'}
                            (
                            {item?.productDetailData?.productDetailData
                              ?.battery ?? '-'} */}
                            {item?.productDetailData?.productDetailData
                              ?.hearingAidTypeName
                              ? item?.productDetailData?.productDetailData
                                  ?.hearingAidTypeName
                              : '-'}
                            :{item?.serialNumber ? item?.serialNumber : '-'}(
                            {item?.productDetailData?.productDetailData
                              ?.batteryName
                              ? item?.productDetailData?.productDetailData
                                  ?.batteryName
                              : 'R'}
                            ){/** 충전 방식 */}
                            {/* {item?.productDetailData?.productDetailData
                              ?.chargingType === 'BA'
                              ? '배터리형'
                              : item?.productDetailData?.productDetailData
                                    ?.chargingType === 'CH'
                                ? '충전형'
                                : ''} */}
                          </div>
                        </div>
                        {/* <img
                      className="m-0"
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/btn_del_send2.png'
                      }
                      alt=""
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteAidModal(index);
                      }}
                      style={{
                        width: '20px',
                        height: '20px',
                      }}
                    /> */}
                      </div>
                      <div className="myaccordion_boxbtm">
                        <div className="line">
                          보증
                          <span>
                            {/** 보증 기간 */}
                            {item?.warrantyPeriod
                              ? item?.warrantyPeriod
                              : '-'}{' '}
                            개월
                          </span>
                        </div>
                        <div className="line">
                          판매
                          <span>
                            {/** 판매 일자 */}
                            {item?.saleDate
                              ? dayjs(item?.saleDate).format('YYYY년 MM월 DD일')
                              : '-'}
                            {/** 판매 가격 */}(
                            {item?.salePrice
                              ? formatNumberWithCommas(item?.salePrice)
                              : '-'}
                            )
                          </span>
                        </div>
                        <div className="line">
                          {' '}
                          {/** 충전 방식 */}
                          {item?.productDetailData?.productDetailData &&
                          item?.productDetailData?.productDetailData
                            ?.chargingType === 'BA'
                            ? '배터리형'
                            : item?.productDetailData?.productDetailData
                                  ?.chargingType === 'CH'
                              ? '충전형'
                              : ''}{' '}
                          {/** 실제 이름? */}
                          {item?.productDetailData?.productDetailData &&
                            item?.productDetailData?.productDetailData
                              ?.standardName}
                        </div>
                      </div>
                    </div>
                  </>
                );
              })}
            </div>
          )}
      </div>
    </>
  );
};

export default UsingHearingAid;
