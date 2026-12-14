import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../../common/components/EmptyTr';
import CustomSelectUc from '../../../../../common/components/selectbox/CustomSelectUc';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import { jwtInfo, siteInfo } from '../../../../../common/state';
import { formatComma } from '../../../../../common/utils/formatComma';
import { maskText } from '../../../../../common/utils/maskText';
import { unformatNumber } from '../../../../../common/utils/unformatNumber';
import { getExperienceMaterialRegisterTab1Path } from '../../../../../common/experience/experienceMaterialRegisterPath';
import { parseExperienceMoney } from '../../../../../common/experience/experienceRequestAmount';
import {
  parseExperienceRequestCategory,
  resolveExperienceRequestGatingIds,
} from '../../../experience-material-register/_local/materialRegisterExperienceStore';
import {
  useExperienceGetPurchaseDetailId,
  useExperienceGetPurchaseHistoryId,
} from '../../_local/purchaseExperienceHooks';
import { GetPurchaseHistoryIdForm } from '../../../../../interface/purchase';
import CompleteModal from './CompleteModal';
import ItemChangeModal from './ItemChangeModal';
import MaterialUnitModal from './MaterialUnitModal';
import OrderCalendarModal from './OrderCalendarModal';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';
import { joinCategoryPipeLabel } from '../../../../../common/utils/parsingCategoryList';

const RequestDetailModal = ({ id }: { id: number }) => {
  const { pathname } = useLocation();
  const jwt = useAtomValue(jwtInfo);
  const site = useAtomValue(siteInfo);

  const { role } = useRole();
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { register, control, handleSubmit, reset, getValues, watch, setValue } =
    useForm<any>();

  // 요청 상세 조회
  const { data: getPurchaseDetailId } = useExperienceGetPurchaseDetailId(id);
  // 요청 상태 변경 이력 조회
  const { data: getPurchaseHistoryId } = useExperienceGetPurchaseHistoryId(id);

  const defaultQuantity = getPurchaseDetailId?.quantity;

  const status = watch('status');

  useEffect(() => {
    if (!status) return;
    if (status.trim() === '요청취소' || status === '반려') {
      reset({
        ...getValues(),
        quantity: formatComma(defaultQuantity),
      });
    } else {
      reset({
        ...getValues(),
        quantity: Number(defaultQuantity),
      });
    }
  }, [status]);

  useEffect(() => {
    if (!getPurchaseDetailId) return;
    const gate = resolveExperienceRequestGatingIds(
      getPurchaseDetailId.materialId,
      {
        materialTypeId: Number(getPurchaseDetailId.materialTypeId),
        supplyTypeId: Number(getPurchaseDetailId.supplyTypeId),
      },
    );
    if (gate.materialTypeId === 3) {
      resetModal(1);
      if (role === 3) {
        handleModal({
          isOpen: true,
          className: 'title_pr15',
          title: '❗️신규 품목을 선택하셨습니다.',
          contents:
            '지급 대상 여부를 선택해야 합니다.\n 자재 data 페이지로 이동하시겠습니까?',
          type: 'select',
          depth: 2,
          callback: () => {
            localStorage.setItem('modalOpen', 'true');
            goToNavigation(
              getExperienceMaterialRegisterTab1Path(pathname),
              { id: getPurchaseDetailId?.materialId },
              false,
            );
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        className: 'title_pr15',
        title: '❗️신규 품목을 선택하셨습니다.',
        contents: '책임 관리자가 지급대상 여부를 처리중입니다.',
        type: 'alert',
        depth: 2,
      });
      return;
    }

    if (gate.supplyTypeId === 2) {
      resetModal(1);
      handleModal({
        isOpen: true,
        className: 'title_pr15',
        title: '❗️미지급 품목을 선택하셨습니다.',
        contents: '지급 대상이 아닙니다.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    const st = getPurchaseDetailId.status?.trim() ?? '';
    const statusNorm =
      st === '요청' || st === '지급요청' || st === '구매요청' || st === '등록'
        ? '요청'
        : st === '요청취소' || st === '취소'
          ? '요청취소'
          : st;
    reset({
      ...getPurchaseDetailId,
      status: statusNorm,
    });
  }, [getPurchaseDetailId]);

  // title='품목변경' modalClass='m_md'
  const handleItemChangeModal = () => {
    handleModal({
      isOpen: true,
      title: '품목변경',
      className: 'm_md',
      contents: (
        <ItemChangeModal
          id={id}
          siteId={Number(jwt?.ulevel) === 2 ? 0 : Number(site?.siteId)}
          getPurchaseDetailId={getPurchaseDetailId}
        />
      ),
      type: '',
      depth: 2,
    });
  };

  const onSubmit = (data: any) => {
    if (
      (data?.status?.trim() !== '지급완료' &&
        data?.status?.trim() !== '반려' &&
        data?.status?.trim() !== '요청취소' &&
        data?.status?.trim() !== '요청' &&
        data?.status?.trim() !== '발주완료') ||
      (role === 5 &&
        data?.status?.trim() !== '요청' &&
        data?.status?.trim() !== '요청취소')
    ) {
      handleModal({
        isOpen: true,
        contents: '변경할 상태를 선택해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }

    // const quantity = String(data?.quantity ?? '').trim();

    // if (!/^(0|[1-9]\d*)$/.test(quantity)) {
    //   handleModal({
    //     isOpen: true,
    //     contents: '수량은 0 또는 정수만 입력 가능합니다.',
    //     type: 'alert',
    //     depth: 2,
    //   });
    //   return;
    // }

    // 지급완료
    if (data.status?.trim() === '지급완료') {
      handleModal({
        isOpen: true,
        title: '지급 수량을 입력해주세요.',
        className: 'm_sm',
        contents: (
          <MaterialUnitModal
            defaultQuantity={getPurchaseDetailId?.quantity}
            data={{
              ...getValues(),
              id: id,
              status: '지급완료',
              quantity: data.quantity ? data.quantity : 0,
              unit: getPurchaseDetailId?.unit ?? getValues('unit'),
              materialId: getPurchaseDetailId?.materialId,
              requester: getPurchaseDetailId?.requester ?? getValues('requester'),
              requesterUid:
                getPurchaseDetailId?.requesterUid ?? getValues('requesterUid'),
            }}
          />
        ),
        type: '',
        depth: 2,
      });
      return;
    }
    // 발주완료
    if (data.status?.trim() === '발주완료') {
      handleModal({
        isOpen: true,
        title: '납기 일자를 입력해주세요.',
        className: 'w-800px h-550px',
        contents: (
          <OrderCalendarModal
            data={{
              ...getValues(),
              id: id,
              quantity: data.quantity ? data.quantity : 0,
            }}
          />
        ),
        type: '',
        depth: 2,
      });
      return;
    }
    // 지급완료 아닐 땐 바로 코멘트 모달
    handleModal({
      isOpen: true,
      title: `${data.status === '요청' ? '요청을' : data.status === '반려' ? '반려를' : data.status.trim() === '요청취소' ? '요청취소를' : '-'} 선택하였습니다.`,
      className: 'm_sm',
      contents: <CompleteModal data={{ ...getValues(), id: id }} />,
      type: '',
      depth: 2,
    });
  };

  // handleModal({
  //   isOpen: true,
  //   title: '❗️신규 품목을 선택하셨습니다.',
  //   contents: (
  //     <>
  //       지급 대상 여부를 선택해야 합니다.
  //       <br />
  //       자재 data 페이지로 이동하시겠습니까?
  //     </>
  //   ),
  //   type: 'select',
  //   depth: 2,
  // });

  // handleModal({
  //   isOpen: true,
  //   title: '지급완료를 선택하였습니다.',
  //   className: 'm_sm',
  //   contents: <CompleteModal />,
  //   type: '',
  //   depth: 2,
  // });

  // handleModal({
  //   isOpen: true,
  //   title: '확인',
  //   contents: (
  //     <>
  //       지급수량이 요청수량보다 적습니다.
  //       <br />
  //       나머지 수량 <span className='point'>2</span>(단위)은 구매요청으로
  //       처리할까요?
  //       <span className='t-mini mt-20px'>
  //         아니오 선택시 입력한 수량으로 완료처리 됩니다.
  //       </span>
  //     </>
  //   ),
  //   type: 'select',
  //   depth: 2,
  //   btnText: '네',
  //   btnText2: '아니오',
  //   callback: () => {},
  // });

  // handleModal({
  //   isOpen: true,
  //   title: '지급 수량을 입력해주세요.',
  //   className: 'm_sm',
  //   contents: <MaterialUnitModal />,
  //   type: '',
  //   depth: 2,
  // });

  const amountValue = watch('amount');

  useEffect(() => {
    if (!amountValue) return;
    if (amountValue === '신규') {
      reset({
        ...getValues(),
        amount: '신규',
      });
    } else {
      reset({
        ...getValues(),
        amount: formatComma(amountValue),
      });
    }
  }, [amountValue]);

  const quantityWatch = watch('quantity');

  useEffect(() => {
    const d = getPurchaseDetailId;
    if (!d) return;
    if (Number(d.materialTypeId) === 3) return;
    const unit = parseExperienceMoney(d.unitPrice);
    const raw = quantityWatch ?? getValues('quantity');
    const q = Number(unformatNumber(String(raw ?? '')));
    if (!Number.isFinite(q)) return;
    const total = Math.round(unit * q);
    setValue('amount', formatComma(String(total)));
  }, [
    quantityWatch,
    getPurchaseDetailId?.unitPrice,
    getPurchaseDetailId?.materialTypeId,
    getPurchaseDetailId,
    setValue,
    getValues,
  ]);

  const sortedHistory = useMemo(() => {
    if (!getPurchaseHistoryId?.length) return [];

    return [...getPurchaseHistoryId].sort((a, b) => {
      const timeA = a.createdAt ? dayjs(a.createdAt).valueOf() : 0;
      const timeB = b.createdAt ? dayjs(b.createdAt).valueOf() : 0;

      return timeB - timeA; // 🔥 최신이 위로 (내림차순)
    });
  }, [getPurchaseHistoryId]);

  return (
    <>
      <section className='modal_body'>
        <div className='table_wrap mb-16px'>
          <table className='my_table col_table modal_table'>
            <colgroup>
              <col style={{ width: '95px' }} />
              <col style={{ width: '130px' }} />
              <col style={{ width: '95px' }} />
              <col style={{ width: '130px' }} />
              <col style={{ width: '95px' }} />
              <col style={{ width: 'auto' }} />
              <col style={{ width: '95px' }} />
              <col style={{ width: 'auto' }} />
            </colgroup>
            <tbody>
              <tr>
                <th className='text-center'>요청일자</th>
                <td>
                  <input
                    type='text'
                    className='my_input left'
                    disabled
                    {...register('requestDate')}
                  />
                </td>
                <th className='text-center'>납기일자</th>
                <td>
                  <input
                    type='text'
                    className='my_input left'
                    disabled
                    {...register('dueDate')}
                  />
                </td>
                <th className='text-center'>상태</th>
                <td>
                  <input
                    type='text'
                    className='my_input left'
                    disabled
                    value={getPurchaseDetailId?.status?.trim()}
                  />
                </td>
                <th className='text-center'></th>
                <td></td>
              </tr>
              <tr>
                <th className='text-center'>요청팀</th>
                <td>
                  <input
                    type='text'
                    className='my_input left'
                    disabled
                    {...register('requestTeam')}
                  />
                </td>
                <th className='text-center'>요청자</th>
                <td>
                  <input
                    type='text'
                    className='my_input left'
                    disabled
                    {...register('requester')}
                  />
                </td>
                <th className='text-center'>수량(단위)</th>
                <td>
                  <div className='input_with_unit'>
                    <Controller
                      control={control}
                      name='quantity'
                      render={({ field }) => (
                        <input
                          type='text'
                          className={`my_input t-right pr-${20 + 5 * maskText(getPurchaseDetailId?.unit).length}px`}
                          min={0}
                          step={1}
                          inputMode='numeric'
                          // onKeyDown={(e) => {
                          //   if (['e', 'E', '.', '-', '+'].includes(e.key)) {
                          //     e.preventDefault();
                          //   }
                          // }}
                          value={formatComma(field.value)}
                          disabled={
                            role === 1 ||
                            role === 2 ||
                            status === '반려' ||
                            status === '요청취소' ||
                            (role === 5 &&
                              jwt?.uid !== getPurchaseDetailId?.requesterUid)
                          }
                          onChange={(e) => {
                            const raw = unformatNumber(e.target.value);

                            if (!/^\d*$/.test(raw)) return; // 숫자만 허용

                            field.onChange(raw); // form에는 숫자값만 저장
                          }}
                        />
                      )}
                    />
                    <span className='unit_text'>
                      ({maskText(getPurchaseDetailId?.unit)})
                    </span>
                  </div>
                </td>
                <th className='text-center'>금액</th>
                <td>
                  <Controller
                    control={control}
                    name='amount'
                    render={({ field }) => (
                      <input
                        type='text'
                        className='my_input t-right'
                        inputMode='numeric'
                        value={formatComma(field.value)}
                        disabled
                      />
                    )}
                  />
                </td>
              </tr>
              <tr>
                <th className='text-center'>품목</th>
                <td colSpan={7}>
                  <div className='flex_row_center g-10px'>
                    <input
                      type='text'
                      className='my_input'
                      disabled
                      value={joinCategoryPipeLabel(
                        parseExperienceRequestCategory(getValues()?.category1),
                        parseExperienceRequestCategory(getValues()?.category2),
                        parseExperienceRequestCategory(getValues()?.category3),
                      )}
                    />
                    <TotalBtn
                      btnText='품목 변경'
                      className='color1 w-90px h-42px'
                      onClick={handleItemChangeModal}
                      disabled={
                        role !== 3
                        // role === 2 ||
                        // role === 1 ||
                        // (role === 5 &&
                        //   jwt?.uid !== getPurchaseHistoryId?.requesterUid)
                      }
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <th className='text-center'>거래처</th>
                <td colSpan={7}>
                  <input
                    type='text'
                    className='my_input'
                    {...register('vendors')}
                    disabled
                    // disabled={!(role === 3 || role === 4)}
                  />
                </td>
              </tr>
              <tr>
                <th className='text-center'>메모</th>
                <td colSpan={7}>
                  <input
                    type='text'
                    className='my_input'
                    placeholder='사용처,도착지,기타메모를 남겨주세요'
                    {...register('description')}
                    disabled={
                      role === 2 ||
                      role === 1 ||
                      (role === 5 &&
                        jwt?.uid !== getPurchaseHistoryId?.requesterUid)
                    }
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className='divider mb-20px' />
        <h3 className='title mb-15px'>
          요청상태 변경 이력
          <span className='point'>{formatNumberComma(sortedHistory?.length ?? 0)}</span>건
        </h3>
        <div className='table_wrap mb-16px' style={{ maxHeight: '300px' }}>
          <table className='my_table modal_table'>
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '130px' }} />
              <col style={{ width: '' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>변경날짜</th>
                <th>상태처리자</th>
                <th>상태</th>
                <th>코멘트</th>
              </tr>
            </thead>
            <tbody>
              {sortedHistory?.length > 0 ? (
                sortedHistory?.map(
                  (item: GetPurchaseHistoryIdForm, index: number) => (
                    <tr>
                      <td>{index + 1}</td>
                      <td>
                        {item.createdAt
                          ? dayjs(item.createdAt).format('YYYY.MM.DD HH:mm')
                          : ''}
                      </td>
                      <td>{item.changer}</td>
                      <td>
                        {item.status === '요청' ||
                        item.status === '등록' ||
                        item.status === '지급요청' ||
                        item.status === '구매요청' ? (
                          <span className='status a'>요청</span>
                        ) : item.status === '요청취소' ||
                          item.status === '취소' ? (
                          <span className='status b'>요청취소</span>
                        ) : item.status === '지급완료' ? (
                          <span className='status c'>{item.status}</span>
                        ) : item.status === '반려' ? (
                          <span className='status d'>{item.status}</span>
                        ) : (
                          <span className='status e'>{item.status}</span>
                        )}
                      </td>
                      <td className='t-left'>{item.comment}</td>
                    </tr>
                  ),
                )
              ) : (
                <EmptyTr colSpan={5} />
              )}
            </tbody>
          </table>
        </div>
        <div className='flex_end g-10px'>
          <CustomSelectUc
            control={control}
            name='status'
            options={
              role === 3 || role === 4
                ? [
                    { value: '지급완료', label: '지급 완료' },
                    { value: '발주완료', label: '발주 완료' },
                    { value: '반려', label: '반려' },
                    { value: '요청취소', label: '요청 취소' },
                    { value: '요청', label: '요청' },
                  ]
                : role === 5
                  ? [
                      { value: '요청', label: '요청' },
                      { value: '요청취소', label: '요청 취소' },
                    ]
                  : []
            }
            placeholder='상태변경'
            className='w-116px h-32px'
            disabled={
              role === 2 ||
              role === 1 ||
              (role === 5 && jwt?.uid !== getPurchaseHistoryId?.requesterUid)
            }
          />
          <TotalBtn
            btnText='변경 완료'
            className='color3'
            onClick={handleSubmit(onSubmit)}
            disabled={
              role === 2 ||
              role === 1 ||
              (role === 5 && jwt?.uid !== getPurchaseHistoryId?.requesterUid)
            }
          />
        </div>
      </section>
    </>
  );
};

export default RequestDetailModal;
