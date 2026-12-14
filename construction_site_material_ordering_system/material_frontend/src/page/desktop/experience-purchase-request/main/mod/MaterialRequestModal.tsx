import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../../common/components/EmptyTr';
import DisplayNumber from '../../../../../common/components/fields/number/DisplayNumber';
import ExposureDisplayNumber from '../../../../../common/components/fields/number/ExposureDisplayNumber';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import { jwtInfo, siteInfo } from '../../../../../common/state';
import { formatComma } from '../../../../../common/utils/formatComma';
import { maskText } from '../../../../../common/utils/maskText';
import {
  joinCategoryPipeLabel,
  parsingCategoryList,
} from '../../../../../common/utils/parsingCategoryList';
import { unformatNumber, toQuantityNumber } from '../../../../../common/utils/unformatNumber';
import { useExperiencePostPurchaseList } from '../../_local/purchaseExperienceHooks';
import MaterialRequestDetailModal from './MaterialRequestDetailModal';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';
import { resolveRequestTeamLabel } from '../../../../../common/utils/resolveRequestTeamLabel';

interface MaterialItem {
  materialId: number | string;
  category1?: string;
  category2?: string;
  category3?: string;
  productName: string;
  unit: string;
  unitPrice: string;
  quantity: number;
  keyword?: string;
  directDepth?: 1 | 2 | 3 | null;
}

interface MaterialRequestForm {
  items: MaterialItem[];
  memo: string;
}

const MaterialRequestModal = () => {
  const jwt = useAtomValue(jwtInfo);
  const site = useAtomValue(siteInfo);

  const { role, findTeamName } = useRole();
  const { handleModal, resetModal } = useModal();

  const { control, handleSubmit, register, getValues } =
    useForm<MaterialRequestForm>({
      defaultValues: {
        items: [],
        memo: '',
      },
    });
  const { fields, append, remove, update } = useFieldArray({
    control,
    name: 'items',
  });

  const { mutate: postPurchaseList } = useExperiencePostPurchaseList();

  useEffect(() => {
    handleModal({
      isOpen: true,
      title: '자재 구매요청',
      className: 'm_md',
      contents: (
        <MaterialRequestDetailModal
          siteId={Number(jwt?.ulevel) === 2 ? 0 : Number(site?.siteId)}
          onConfirm={handleAddItem}
        />
      ),
      type: '',
      depth: 2,
    });
  }, []);

  const handleAddItem = (item: MaterialItem) => {
    append(item);
  };

  const handleAddItemModal = () => {
    handleModal({
      isOpen: true,
      title: '자재 구매요청',
      className: 'm_md',
      contents: (
        <MaterialRequestDetailModal
          siteId={Number(jwt?.ulevel) === 2 ? 0 : Number(site?.siteId)}
          onConfirm={handleAddItem}
        />
      ),
      type: '',
      depth: 2,
    });
  };

  const handleModifyItem = (item: MaterialItem, index: number) => {
    handleModal({
      isOpen: true,
      title: '자재 지급요청',
      className: 'm_md',
      contents: (
        <MaterialRequestDetailModal
          siteId={Number(jwt?.ulevel) === 2 ? 0 : Number(site?.siteId)}
          onConfirm={handleAddItem}
          defaultValue={{
            ...item,
            materialId: String(item.materialId) ?? 'nope',
            quantity: getValues(`items.${index}.quantity`) ?? 0,
          }}
          onChange={(selectItem) =>
            update(index, {
              ...selectItem,
            })
          }
        />
      ),
      type: '',
      depth: 2,
    });
  };

  const onSubmit = (data: MaterialRequestForm) => {
    if (data.items.length === 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '요청할 자재를 추가해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '알림',
      contents: '자재 구매요청을 하시겠습니까?',
      type: 'select',
      depth: 2,
      callback: () => {
        postPurchaseList(
          data.items.map((item) => ({
            siteId: Number(site?.siteId),
            materialId:
              item.materialId !== 'nope' ? Number(item.materialId) : null,
            category1: item.category1 ?? '',
            category2: item.category2 ?? '',
            category3: item.category3 ?? '',
            productName: item.productName,
            unit: item.unit,
            requestTeam: resolveRequestTeamLabel({
              role,
              siteTeamName: site?.teamName,
              jwtTeamName: findTeamName(Number(site?.siteId)),
            }),
            quantity: toQuantityNumber(item.quantity),
            description: data.memo,
            requester: jwt?.uname ? jwt?.uname : '',
            requesterUid: jwt?.uid ? Number(jwt?.uid) : null,
          })),
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200)
                resetModal(1);
            },
          },
        );
      },
    });
  };

  return (
    <>
      <section className='modal_body'>
        <div className='flex_row_between_center  mb-15px'>
          <h3 className='title'>
            담은 요청 자재<span className='point'>{formatNumberComma(fields.length ?? 0)}</span>건
          </h3>
          <TotalBtn
            btnText='추가'
            className='color3 h-36px '
            onClick={handleAddItemModal}
          />
        </div>
        <div className='table_wrap mb-20px' style={{ maxHeight: '300px' }}>
          <table className='my_table modal_table pd4_6'>
            <colgroup>
              <col style={{ width: '70px' }} />
              <col />
              <col style={{ width: '180px' }} />
              <col style={{ width: '160px' }} />
              <col style={{ width: '70px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>품목</th>
                <th>단가</th>
                <th>수량</th>
                <th>삭제</th>
              </tr>
            </thead>
            <tbody>
              {fields?.length > 0 ? (
                fields.map((item, index) => (
                  <tr
                    className='pointer'
                    key={item.id}
                    onClick={() => handleModifyItem(item, index)}
                  >
                    <td>{index + 1}</td>
                    <td className='t-left'>
                      {joinCategoryPipeLabel(
                        parsingCategoryList(String(item.category1 ?? '')),
                        parsingCategoryList(String(item.category2 ?? '')),
                        parsingCategoryList(String(item.category3 ?? '')),
                      )}
                    </td>
                    <td className='t-right'>
                      <ExposureDisplayNumber value={item.unitPrice} />
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <div className='input_group text'>
                        <Controller
                          control={control}
                          name={`items.${index}.quantity`}
                          render={({ field }) => (
                            <input
                              type='text'
                              className='my_input text2'
                              placeholder='수량을 입력해주세요.'
                              inputMode='numeric'
                              value={formatComma(field.value)}
                              onChange={(e) => {
                                const raw = unformatNumber(e.target.value);

                                if (!/^\d*$/.test(raw)) return; // 숫자만 허용

                                field.onChange(raw); // form에는 숫자값만 저장
                              }}
                            />
                          )}
                        />
                        <span className='right'>({maskText(item.unit)})</span>
                      </div>
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <TotalBtn
                        btnText='삭제'
                        className='red m-auto'
                        onClick={() => remove(index)}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={5} />
              )}
            </tbody>
          </table>
        </div>
        <div className='my_textarea_wrap'>
          <textarea
            className='my_textarea mod'
            placeholder='사용처나 도착지 등 기타메모를 남겨주세요.'
            style={{ minHeight: '100px' }}
            {...register('memo')}
          ></textarea>
        </div>
      </section>
      <footer className='modal_footer'>
        <div className='flex_end'>
          <TotalBtn
            btnText='요청하기'
            className='color1 h-36px'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </footer>
    </>
  );
};

export default MaterialRequestModal;
