import { useFieldArray, useFormContext, useWatch } from 'react-hook-form';
import { CustomerHearingAid, PostCustomerApiForm } from '../interface';
import DeleteHearingAidModal from '../mod/DeleteHearingAidModal';
import { useModal } from '../../../../../common/hooks/useModal';
import RegisterAidModal from '../mod/RegisterAidModal';

const HavingHearingAid = () => {
  const { handleModal } = useModal();
  const { register, setValue, control } = useFormContext<PostCustomerApiForm>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'customerHearingAidList',
  });

  // 실시간 값 추적
  const hearingAidList = useWatch({
    control,
    name: 'customerHearingAidList',
  });

  const handleRegisterAidModal = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal',
      modalSize: 'md',
      contents: <RegisterAidModal append={append} useFlag={false} />,
      type: '',
      depth: 1,
    });
  };

  const handleStatusModifyModal = (item: CustomerHearingAid) => {
    // 보청기 상태 수정
    handleModal({
      isOpen: true,
      contents: '보청기 상태를 사용중인 보청기로 변경하시겠습니까?',
      type: 'warning',
      callback: () => {
        setValue(
          `customerHearingAidList.${fields.findIndex(
            (field) => field.customerHearingAidId === item.customerHearingAidId,
          )}.useFlag`,
          true,
          { shouldDirty: true, shouldTouch: true, shouldValidate: true },
        );
      },
      depth: 1,
    });
  };

  const handleDeleteAidModal = (index: number) => {
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'modal_alert',
      contents: <DeleteHearingAidModal remove={() => remove(index)} />,
      type: '',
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
        {fields.length > 0 &&
          fields.some((hearingAid) => !hearingAid?.useFlag) && (
            <div className="myaccordion_content">
              {fields.map((item, index) => {
                if (item.useFlag) return null;

                const thumbnailUrl = item.productDetailData?.thumbnail?.fileKey
                  ? process.env.REACT_APP_FILE_SERVER_URL +
                    `/product/${item.productDetailData.thumbnail.fileKey}`
                  : null;

                return (
                  <>
                    <div
                      className={`myaccordion_box ${item?.side === 'Rt' && 'red'} mb-10px`}
                      role="button"
                      style={{ position: 'relative' }}
                      // onClick={() => handleStatusModifyModal(item)}
                    >
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/btn_del_send2.png'
                        }
                        alt=""
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteAidModal(
                            Number(item?.customerHearingAidId),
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
                        {item.productDetailData?.thumbnail?.fileKey &&
                        thumbnailUrl !== null ? (
                          <img src={thumbnailUrl} alt="" />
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
                              item.productDetailData?.productData
                                ?.manufacturerName
                            }{' '}
                            {item.productDetailData?.productData.productName}
                            <span
                              className={
                                item.productDetailData?.productData
                                  ?.hearingAidTypeName === 'CIC'
                                  ? 'red'
                                  : undefined
                              }
                            >
                              {item.productDetailData?.productData
                                ?.hearingAidTypeName ?? '-'}
                            </span>
                          </div>
                          <div
                            className="line2"
                            style={{
                              color:
                                item?.side === 'Rt' ? '#ee5454' : '#0163a1',
                            }}
                          >
                            {item?.productDetailData?.productData
                              ?.hearingAidTypeName ?? '-'}
                            :{item?.serialNumber ? item?.serialNumber : '-'}(
                            {item?.productDetailData?.productData?.battery ??
                              '-'}
                            )
                          </div>
                        </div>
                      </div>
                      <div className="myaccordion_boxbtm">
                        <div
                          className="line text-center"
                          style={{ marginTop: '20px', fontSize: '16px' }}
                        >
                          판매 전 보청기 정보는 표시되지 않습니다.
                        </div>
                      </div>
                      {/* <div className="myaccordion_boxbtm">
                    <div className="line">
                      보증<span>1년 11개월</span>
                    </div>
                    <div className="line">
                      판매<span>2025년 2월 3일(6,500,000)</span>
                    </div>
                    <div className="line">충전형 미니 RIE * 스마트 무선</div>
                  </div> */}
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

export default HavingHearingAid;
