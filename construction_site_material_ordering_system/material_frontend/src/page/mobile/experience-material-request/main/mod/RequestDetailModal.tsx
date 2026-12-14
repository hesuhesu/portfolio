import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import CustomSelectUc from '../../../../../common/components/selectbox/CustomSelectUc';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import { jwtInfo, siteInfo } from '../../../../../common/state';
import { formatComma } from '../../../../../common/utils/formatComma';
import { maskText } from '../../../../../common/utils/maskText';
import { unformatNumber } from '../../../../../common/utils/unformatNumber';
import { parseExperienceMoney } from '../../../../../common/experience/experienceRequestAmount';
import { parseExperienceRequestCategory } from '../../../../desktop/experience-material-register/_local/materialRegisterExperienceStore';
import {
  useExperienceGetMaterialRequestDetailId,
  useExperienceGetMaterialRequestHistoryId,
} from '../../../../desktop/experience-material-request/_local/materialRequestExperienceHooks';
import { GetMaterialRequestHistoryIdForm } from '../../../../../interface/material';
import CompleteModal from './CompleteModal';
import ItemChangeModal from './ItemChangeModal';
import MaterialUnitModal from './MaterialUnitModal';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';
import { joinCategoryPipeLabel } from '../../../../../common/utils/parsingCategoryList';

const RequestDetailModal = ({ id }: { id: number }) => {
  const jwt = useAtomValue(jwtInfo);
  const site = useAtomValue(siteInfo);

  const { role } = useRole();
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { register, control, handleSubmit, reset, getValues, watch, setValue } =
    useForm<any>();

  // 요청 상세 조회
  const { data: getMaterialRequestDetailId } =
    useExperienceGetMaterialRequestDetailId(id);
  // 요청 상태 변경 이력 조회
  const { data: getMaterialRequestHistoryId } =
    useExperienceGetMaterialRequestHistoryId(id);

  const defaultQuantity = getMaterialRequestDetailId?.quantity;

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
        quantity: formatComma(defaultQuantity),
      });
    }
  }, [status]);

  // 상세 변경 api -> 예정
  // const { mutate: patchMaterialRequest } = usePatchMaterialRequest();

  useEffect(() => {
    if (!getMaterialRequestDetailId) return;
    const st = getMaterialRequestDetailId.status?.trim() ?? '';
    const statusNorm =
      st === '요청' || st === '지급요청' || st === '구매요청' || st === '등록'
        ? '요청'
        : st === '요청취소' || st === '취소'
          ? '요청취소'
          : st;
    reset({
      ...getMaterialRequestDetailId,
      status: statusNorm,
    });
  }, [getMaterialRequestDetailId]);

  const handleItemChangeModal = () => {
    handleModal({
      isOpen: true,
      title: '품목변경',
      className: 'm_sm',
      contents: (
        <ItemChangeModal
          id={id}
          siteId={Number(jwt?.ulevel) === 2 ? 0 : Number(site?.siteId)}
          getMaterialRequestDetailId={getMaterialRequestDetailId}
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
        data?.status?.trim() !== '요청') ||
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
            defaultQuantity={getMaterialRequestDetailId?.quantity}
            data={{
              ...getValues(),
              id: id,
              status: '지급완료',
              quantity: data.quantity ? data.quantity : 0,
              unit: getMaterialRequestDetailId?.unit ?? getValues('unit'),
              materialId: getMaterialRequestDetailId?.materialId,
              requester:
                getMaterialRequestDetailId?.requester ?? getValues('requester'),
              requesterUid:
                getMaterialRequestDetailId?.requesterUid ??
                getValues('requesterUid'),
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
      title: `${data.status === '요청' ? '요청을' : data.status === '반려' ? '반려를' : data.status.trim() === '요청취소' ? '요청취소를' : data.status.trim() === '지급완료' ? '지급완료를' : '-'} 선택하였습니다.`,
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

  const priceValue = watch('price');

  useEffect(() => {
    if (!priceValue) return;
    if (priceValue === '신규') {
      reset({
        ...getValues(),
        price: '신규',
      });
    } else {
      reset({
        ...getValues(),
        price: formatComma(priceValue),
      });
    }
  }, [priceValue]);

  const quantityWatch = watch('quantity');

  useEffect(() => {
    const d = getMaterialRequestDetailId;
    if (!d) return;
    if (Number(d.materialTypeId) === 3) return;
    const unit = parseExperienceMoney(d.unitPrice);
    const raw = quantityWatch ?? getValues('quantity');
    const q = Number(unformatNumber(String(raw ?? '')));
    if (!Number.isFinite(q)) return;
    const total = Math.round(unit * q);
    setValue('price', formatComma(String(total)));
  }, [
    quantityWatch,
    getMaterialRequestDetailId?.unitPrice,
    getMaterialRequestDetailId?.materialTypeId,
    getMaterialRequestDetailId,
    setValue,
    getValues,
  ]);

  // 이력 최신순 정렬
  const sortedHistory = useMemo(() => {
    if (!getMaterialRequestHistoryId?.length) return [];

    return [...getMaterialRequestHistoryId].sort((a, b) => {
      const timeA = a.createdAt ? dayjs(a.createdAt).valueOf() : 0;
      const timeB = b.createdAt ? dayjs(b.createdAt).valueOf() : 0;

      return timeB - timeA; // 🔥 최신이 위로 (내림차순)
    });
  }, [getMaterialRequestHistoryId]);

  return (
    <>
      <section className='modal_body'>
        <div className='table_wrap mb-14px'>
          <table className='my_table col_table modal_table'>
            <tbody>
              <tr>
                <td>
                  <div className='input_group text disabled'>
                    <span className='left'>요청일자</span>
                    <input
                      type='text'
                      className='my_input'
                      disabled
                      {...register('requestDate')}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className='input_group text disabled'>
                    <span className='left'>최근이력</span>
                    <input
                      type='text'
                      className='my_input'
                      {...register('lastHistoryDate')}
                      disabled
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className='input_group text disabled'>
                    <span className='left'>상태</span>
                    <input
                      type='text'
                      className='my_input'
                      disabled
                      value={getMaterialRequestDetailId?.status?.trim()}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className='input_group text disabled'>
                    <span className='left'>요청팀</span>
                    <input
                      type='text'
                      className='my_input'
                      disabled
                      {...register('requestTeam')}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className='input_group text disabled'>
                    <span className='left'>요청자</span>
                    <input
                      type='text'
                      className='my_input'
                      disabled
                      {...register('requester')}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className='my_textarea_wrap'>
                    <textarea
                      className='my_textarea'
                      style={{ minHeight: '88px' }}
                      disabled
                      value={joinCategoryPipeLabel(
                        parseExperienceRequestCategory(getValues()?.category1),
                        parseExperienceRequestCategory(getValues()?.category2),
                        parseExperienceRequestCategory(getValues()?.category3),
                      )}
                    ></textarea>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div
                    className='input_group text disabled'
                    style={{
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <span className='left'>수량(단위)</span>

                    <Controller
                      control={control}
                      name='quantity'
                      render={({ field }) => (
                        <input
                          type='text'
                          className={`my_input t-right pr-${20 + 5 * maskText(getMaterialRequestDetailId?.unit).length}px`}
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
                              Number(jwt?.uid) !==
                                Number(
                                  getMaterialRequestDetailId?.requesterUid,
                                ))
                          }
                          onChange={(e) => {
                            const raw = unformatNumber(e.target.value);

                            if (!/^\d*$/.test(raw)) return; // 숫자만 허용

                            field.onChange(raw); // form에는 숫자값만 저장
                          }}
                        />
                      )}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        right: '3px',
                        fontSize: '13px',
                        color: '#999',
                        pointerEvents: 'none',
                      }}
                    >
                      ({maskText(getMaterialRequestDetailId?.unit)})
                    </span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className='input_group text disabled'>
                    <span className='left'>금액</span>
                    <Controller
                      control={control}
                      name='price'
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
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <TotalBtn
                    btnText='품목 변경'
                    className='color1 w-100 h-42px'
                    onClick={handleItemChangeModal}
                    disabled={
                      role !== 3
                      // role === 2 ||
                      // role === 1 ||
                      // (role === 5 &&
                      //   jwt?.uid !== getPurchaseHistoryId?.requesterUid)
                    }
                  />
                </td>
              </tr>
              <tr>
                <td>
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
                <td>
                  <div className='my_textarea_wrap'>
                    <textarea
                      className='my_textarea'
                      style={{ minHeight: '88px' }}
                      placeholder='사용처,도착지,기타메모를 남겨주세요'
                      {...register('description')}
                      disabled={
                        role === 1 ||
                        role === 2 ||
                        (role === 5 &&
                          Number(jwt?.uid) !==
                            Number(getMaterialRequestDetailId?.requesterUid))
                      }
                    ></textarea>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className='flex_end g-8px mb-16px'>
          <CustomSelectUc
            control={control}
            name='status'
            options={
              role === 2 || role === 3 || role === 4
                ? [
                    { value: '지급완료', label: '지급 완료' },
                    { value: '반려', label: '반려' },
                    { value: '요청취소', label: '요청 취소' },
                    { value: '요청', label: '요청' },
                  ]
                : role === 5
                  ? [
                      { value: '요청', label: '요청' },
                      { value: '요청취소', label: '요청취소' },
                    ]
                  : []
            }
            placeholder='상태변경'
            className='w-116px h-32px'
            disabled={
              role === 1 ||
              role === 2 ||
              (role === 5 &&
                Number(jwt?.uid) !==
                  Number(getMaterialRequestDetailId?.requesterUid))
            }
          />
          <TotalBtn
            btnText='변경 완료'
            className='color3'
            onClick={handleSubmit(onSubmit)}
            disabled={
              role === 1 ||
              role === 2 ||
              (role === 5 &&
                Number(jwt?.uid) !==
                  Number(getMaterialRequestDetailId?.requesterUid))
            }
          />
        </div>

        <h3 className='title mb-2px'>
          요청상태 변경 이력
          <span className='point'>{formatNumberComma(sortedHistory?.length ?? 0)}</span>건
        </h3>
        <ul className='my_list_wrap uld d2'>
          {sortedHistory?.length > 0 ? (
            sortedHistory?.map(
              (item: GetMaterialRequestHistoryIdForm, index: number) => (
                <li>
                  <div className='li_top_contents mb-8px'>
                    <p className='flex_row_center_wrap'>
                      <span>
                        {item.createdAt
                          ? dayjs(item.createdAt).format('YYYY.MM.DD HH:mm')
                          : ''}
                      </span>
                      <span>{item.changer}</span>
                      <span
                        className={`status m-0 ${
                          item.status === '요청' ||
                          item.status === '등록' ||
                          item.status === '지급요청' ||
                          item.status === '구매요청'
                            ? 'a'
                            : item.status === '요청취소' ||
                                item.status === '취소'
                              ? 'b'
                              : item.status === '지급완료'
                                ? 'c'
                                : item.status === '반려'
                                  ? 'd'
                                  : 'e'
                        }`}
                      >
                        {item.status === '요청취소' || item.status === '취소'
                          ? '요청취소'
                          : item.status === '지급요청' ||
                              item.status === '구매요청' ||
                              item.status === '등록'
                            ? '요청'
                            : item.status}
                      </span>
                    </p>
                  </div>
                  <div className='li_bottom_contents'>
                    <p className='flex_row_center'>
                      <span className='date t-777'>{item.comment}</span>
                    </p>
                  </div>
                </li>
              ),
            )
          ) : (
            <li className='flex_center_center'>
              <p>조회된 데이터가 없습니다.</p>
            </li>
          )}
        </ul>
      </section>
    </>
  );
};

export default RequestDetailModal;
