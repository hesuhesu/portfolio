import { Modal } from 'react-bootstrap';
import RangeDatepicker from '../../../common/component/datepicker/RangeDatepicker';
import { useModal } from '../../../common/hooks/useModal';
import ConsultationSelectOwnedHearingAidInner from '../../customer/detail/middle/features/modal/consultation/ConsultationSelectOwnedHearingAidInner';
import { useEffect, useState } from 'react';
import ScheduleCustomerSearch from '../../schedule/mod/ScheduleCustomerSearch';
import { FormProvider, useForm } from 'react-hook-form';
import {
  CustomerMiddleReserveType,
  defaultCustomerMiddleReserve,
} from '../../customer/detail/middle/interface';
import dayjs from 'dayjs';
import InputTextareaUc from '../../../common/component/fields/textarea/InputTextareaUc';
import ReservePurposeSelect from '../../../common/component/fields/select/ReservePurposeSelect';
import { DEFAULT_RESERVE_PURPOSE } from '../../../common/constants/reservePurpose';
import useDashboardReserve from '../hooks/functions/useDashboardReserve';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';
import { PostMainpageCalendarApiForm } from '../interface';

const DashboardReserve = ({
  searchParams,
  setSearchParams,
  franchiseId,
  selectfranchiseName,
  initialReserveAt,
}: {
  searchParams: PostMainpageCalendarApiForm;
  setSearchParams: React.Dispatch<
    React.SetStateAction<PostMainpageCalendarApiForm>
  >;
  franchiseId: number | null;
  selectfranchiseName: string;
  initialReserveAt?: string;
}) => {
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const [customerName, setCustomerName] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(
    null,
  );
  // 예약 등록/수정 데이터 폼 생성
  const reserveDataForm = useForm<CustomerMiddleReserveType>({
    defaultValues: defaultCustomerMiddleReserve,
  });
  const { control, getValues, setValue, watch } = reserveDataForm;
  const onModalClosed = () => {
    setSearchParams({ ...searchParams, renderKey: !searchParams.renderKey });
  };

  // 예약 관련 버튼 핸들러 생성
  const { btnReserveSave } = useDashboardReserve(
    reserveDataForm,
    onModalClosed,
  );
  // const handleSave = () => {
  //   btnReserveSave(isValidSuccess);
  //   console.log('폼 전체 값:', reserveDataForm.getValues());
  //   console.log('reserveAt 값:', reserveDataForm.getValues('reserveAt'));
  //   console.log('reserveEndAt 값:', reserveDataForm.getValues('reserveEndAt'));
  // };

  useEffect(() => {
    setValue('franchiseId', franchiseId ?? 0);
  }, [franchiseId]);

  // 초기화
  useEffect(() => {
    setValue(
      'reserveAt',
      dayjs(initialReserveAt).format('YYYY-MM-DDTHH:mm:ss'),
    );
    setValue(
      'reserveEndAt',
      dayjs(initialReserveAt).add(30, 'minute').format('YYYY-MM-DDTHH:mm:ss'),
    );
    setValue('content', '');
  }, []);

  // 고객 선택하기 모달
  const handleAddCustomer = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal',
      modalSize: 'md',
      contents: (
        <ScheduleCustomerSearch
          franchiseId={franchiseId}
          selectCustomerId={selectedCustomerId ?? 0}
          setSelectCustomer={(customer) => {
            setCustomerName(customer?.name ?? '');
            setSelectedCustomerId(customer?.customerId ?? 0);
            setValue('customerId', customer?.customerId ?? 0);
          }}
        />
      ),
      type: '',
      depth: 2,
    });
  };

  // 시작일시 지정 - 종료일시가 없으면 시작일시를 +30분한 일시로 자동완성
  function handleStartChange(dateStr: string) {
    setValue('reserveAt', dateStr);
  }

  useEffect(() => {
    if (watch('reserveAt')) {
      const startDate = dayjs(watch('reserveAt'));
      const currentEndStr = watch('reserveEndAt');

      const plus30 = startDate.add(30, 'minute');

      if (!currentEndStr || dayjs(currentEndStr).isBefore(plus30)) {
        setValue('reserveEndAt', plus30.format('YYYY-MM-DDTHH:mm:ss'));
      }
    }
  }, [watch('reserveAt')]);

  // 종료일시 지정 - 시작일시가 없으면 시작일시를 -30분한 일시로 자동완성
  function handleEndChange(dateStr: string) {
    setValue('reserveEndAt', dateStr);
  }

  useEffect(() => {
    if (watch('reserveEndAt')) {
      const endDate = dayjs(watch('reserveEndAt'));
      const currentStartStr = watch('reserveAt');

      const minus30 = endDate.subtract(30, 'minute');

      if (!currentStartStr || dayjs(currentStartStr).isAfter(minus30)) {
        setValue('reserveAt', minus30.format('YYYY-MM-DDTHH:mm:ss'));
      }
    }
  }, [watch('reserveEndAt')]);

  // validAt(예약 시간대 중복 검증)
  // const {
  //   isFetched: isValidDone,
  //   isSuccess: isValidSuccess,
  //   isError: isValidError,
  // } = useGetCustomerMiddleReserveValidAt({
  //   reserveAt: watch('reserveAt'),
  //   reserveEndAt: watch('reserveEndAt'),
  //   reserveId: 0,
  //   franchiseId: franchiseId ?? 0,
  // });

  // 보청기 정보 선택하기 모달
  const btnSelectOwnedHearingAid = () => {
    if (!selectedCustomerId) {
      handleModal({
        isOpen: true,
        contents: '고객을 먼저 선택해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <ConsultationSelectOwnedHearingAidInner
          customerId={String(selectedCustomerId)}
          depth={3}
          btnSelect={(data) => {
            if (data.length === 0) {
              handleModal({
                isOpen: true,
                contents: '보청기를 선택해주세요.',
                type: 'alert',
                depth: 2,
              });

              return;
            }
            const existingIds = getValues('hearingAidIdList') ?? [];
            const newIds = data.map((item) =>
              Number(item.customerHearingAidId),
            );

            // 중복 체크
            const duplicateIds = newIds.filter((id) =>
              existingIds.includes(id),
            );
            if (duplicateIds.length > 0) {
              handleModal({
                isOpen: true,
                contents: '이미 선택된 보청기입니다.',
                type: 'alert',
                depth: 2,
              });
              return;
            }

            const list = [...(getValues('hearingAidInfoList') ?? []), ...data];

            setValue('hearingAidInfoList', list);
            setValue('hearingAidIdList', newIds);
            resetModal(2);
          }}
        />
      ),
      title: '보청기 선택',
      className: 'my_modal modal_600',
      modalSize: 'md',
      depth: 2,
    });
  };

  const handleRegister = () => {
    const mobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const url = `${process.env.PUBLIC_URL}/customer/register`;
    const mobileUrl = `${process.env.PUBLIC_URL}/mobile/customer/register`;
    window.open(mobile ? mobileUrl : url, '_blank');
    // goToNavigation('customer/register', {}, false);
  };

  // 선택한 보청기 제거
  const removeHearingAid = (idx: number) => {
    const list = getValues('hearingAidInfoList')?.filter(
      (_, idx2) => idx !== idx2,
    );

    if (list) {
      setValue('hearingAidInfoList', list);
    }
  };

  return (
    <FormProvider {...reserveDataForm}>
      <Modal.Header closeButton>
        <Modal.Title>일정 예약</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="table_stats">기본정보</div>

        <div className="table_scroll">
          <table className="table table-bordered my_table mw-unset">
            <colgroup>
              <col style={{ width: '110px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>고객 이름</th>
                <td className="p-4px">
                  <div className="d-flex">
                    <input
                      type="text"
                      className="form-control"
                      disabled
                      value={customerName}
                    />
                    <button
                      className="btn btn-success color-2 w-80px btn_sm ms-5px"
                      onClick={handleAddCustomer}
                    >
                      <img
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/icon_search.svg'
                        }
                        alt=""
                      />
                      검색
                    </button>
                  </div>
                </td>
              </tr>
              <tr>
                <th>예약 센터</th>
                <td className="p-4px">
                  <input
                    type="text"
                    className="form-control"
                    disabled
                    value={selectfranchiseName}
                  />
                </td>
              </tr>
              <tr>
                <th>예약 일시</th>
                <td className="p-5px">
                  <RangeDatepicker
                    rangeWrapperClassName={
                      'd-flex align-items-center range_5px'
                    }
                    format={'datetime-local'}
                    value={
                      watch('reserveAt') ||
                      (initialReserveAt
                        ? dayjs(initialReserveAt).format('YYYY-MM-DDTHH:mm:ss')
                        : '')
                    }
                    valueEnd={
                      watch('reserveEndAt') ||
                      (initialReserveAt
                        ? dayjs(initialReserveAt)
                            .add(30, 'minute')
                            .format('YYYY-MM-DDTHH:mm:ss')
                        : '')
                    }
                    onChange={handleStartChange}
                    onChangeEnd={handleEndChange}
                    timeIntervals={30}
                    timeIntervalsEnd={30}
                  />
                  {/* validAt(예약 시간대 중복 검증)*/}
                  {/*{isValidDone && (*/}
                  {/*  <div className="d-flex justify-content-end mt-5px">*/}
                  {/*    {isValidSuccess && (*/}
                  {/*      <span className="text-primary">*/}
                  {/*        가능한 예약 일시입니다.*/}
                  {/*      </span>*/}
                  {/*    )}*/}
                  {/*    {isValidError && (*/}
                  {/*      <span className="text-danger">*/}
                  {/*        선택한 시간에 예약 건이 존재합니다.*/}
                  {/*      </span>*/}
                  {/*    )}*/}
                  {/*  </div>*/}
                  {/*)}*/}
                </td>
              </tr>
              <tr>
                <th>보청기 정보</th>
                <td className="p-4px">
                  <div className="tokens_outer">
                    <ul className="tokens_list">
                      {watch('hearingAidInfoList').map((el, idx) => (
                        <li>
                          <div>
                            {(el.productDetailData as any)?.productDetailData
                              ? (el.productDetailData as any)?.productDetailData
                                  ?.productName
                              : (el.productDetailData as any)?.productName}
                          </div>
                          <button
                            className="btn btn-default p-0"
                            onClick={() => removeHearingAid(idx)}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/btn_del_send2.png'
                              }
                              alt=""
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                    <button
                      className="btn btn-success color-2 w-80px btn_sm"
                      onClick={btnSelectOwnedHearingAid}
                    >
                      선택하기
                    </button>
                  </div>
                  {/* <button
                    className="btn btn-success color-2 w-80px btn_sm"
                    onClick={btnSelectOwnedHearingAid}
                  >
                    선택하기
                  </button> */}
                </td>
              </tr>
              <tr>
                <th>예약 목적</th>
                <td className="p-4px">
                  <ReservePurposeSelect
                    value={watch('purpose') ?? DEFAULT_RESERVE_PURPOSE}
                    onChange={(purpose) => setValue('purpose', purpose)}
                  />
                </td>
              </tr>
              <tr>
                <th>예약 내용</th>
                <td className="p-4px">
                  <InputTextareaUc
                    control={control}
                    name="content"
                    className="h-76px"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Modal.Body>
      <Modal.Footer className="justify-content-between">
        <button
          className="btn btn-primary color-2 btn_sm w-120px"
          onClick={handleRegister}
        >
          신규 고객 등록
        </button>
        <div className="d-flex align-items-center m-0">
          <button
            className="btn btn-primary color-3 btn_sm w-60px"
            onClick={() => {
              // validAt(예약 시간대 중복 검증)
              // btnReserveSave(isValidSuccess);
              btnReserveSave(true);
            }}
            // onClick={handleSave}
          >
            저장
          </button>
          <button
            className="btn btn-light color-4 btn_sm w-60px ms-5px"
            onClick={() => {
              resetModal(1);
            }}
          >
            취소
          </button>
        </div>
      </Modal.Footer>
    </FormProvider>
  );
};

export default DashboardReserve;
