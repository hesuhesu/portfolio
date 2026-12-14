import { useQueryClient } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import CustomSelectUc from '../../../../../common/components/selectbox/CustomSelectUc';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import { siteInfo } from '../../../../../common/state';
import { checkBraceStructure } from '../../../../../common/utils/checkBraceStructure';
import { formatComma } from '../../../../../common/utils/formatComma';
import { unformatNumber } from '../../../../../common/utils/unformatNumber';
import { useGetMaterialMaterialId } from '../../../../../hooks/material/useGetMaterialMaterialId';
import { usePatchMaterial } from '../../../../../hooks/material/usePatchMaterial';
import { PatchMaterialApiForm } from '../../../../../interface/material';

const MaterialDataModal = ({ materialId }: { materialId: number }) => {
  const qc = useQueryClient();
  const site = useAtomValue(siteInfo);
  const { role } = useRole();
  const { handleModal, resetModal } = useModal();

  const [categories, setCategories] = useState<{
    category1: string;
    category2: string;
    category3: string;
  } | null>({
    category1: '',
    category2: '',
    category3: '',
  });

  const { control, register, handleSubmit, reset } =
    useForm<PatchMaterialApiForm>();

  const { data: getMaterialMaterialId } = useGetMaterialMaterialId({
    materialId: materialId ?? 0,
    siteId: site?.siteId ?? null,
  });
  const { mutate: patchMaterial } = usePatchMaterial();

  useEffect(() => {
    if (getMaterialMaterialId) {
      const c = (v: string | undefined | null) => (v == null ? '' : String(v));
      const c1 = c(getMaterialMaterialId.category1);
      const c2 = c(getMaterialMaterialId.category2);
      const c3 = c(getMaterialMaterialId.category3);
      setCategories({ category1: c1, category2: c2, category3: c3 });
      reset({
        ...getMaterialMaterialId,
        category1: c1,
        category2: c2,
        category3: c3,
        materialTypeId:
          getMaterialMaterialId?.typeName === '주자재'
            ? '1'
            : getMaterialMaterialId?.typeName === '소모자재 및 기타' ||
                getMaterialMaterialId?.typeName === '소모자재, 기타'
              ? '2'
              : '',
        supplyTypeId:
          getMaterialMaterialId?.supplyName === '지급'
            ? '1'
            : getMaterialMaterialId?.supplyName === '미지급'
              ? '2'
              : '',
        spec1: getMaterialMaterialId?.specDetail1,
        spec2: getMaterialMaterialId?.specDetail2,
        spec3: getMaterialMaterialId?.specDetail3,
      });
    }
  }, [getMaterialMaterialId, reset]);

  const onSubmit = (formData: PatchMaterialApiForm) => {
    console.log('formData:', formData);
    if (!formData.materialTypeId || !formData.supplyTypeId) {
      handleModal({
        isOpen: true,
        className: 'title_pr15 w-400px',
        title: '❗️자재구분과 지급구분을 선택하세요.',
        contents: '수정 시 자재구분과 지급구분은\n 필수 선택 항목입니다.',
        type: 'alert',
        depth: 2,
      });
      return;
    }

    if (
      formData.unit.trim() === '' ||
      formData.category1.trim() === '' ||
      formData.productName.trim() === ''
    ) {
      console.log('unit:', formData.unit);
      const missingFields = [
        formData.category1.trim() === '' && '카테고리1',
        formData.productName.trim() === '' && '품명',
        formData.unit.trim() === '' && '단위',
      ].filter((v): v is string => Boolean(v)); // ✅ 타입 가드

      if (missingFields.length > 0) {
        const lastWord = missingFields[missingFields.length - 1];

        const hasBatchim = (word: string) => {
          const lastChar = word[word.length - 1];
          const code = lastChar.charCodeAt(0) - 44032;
          return code % 28 !== 0;
        };

        const particle = hasBatchim(lastWord) ? '은' : '는';

        handleModal({
          isOpen: true,
          className: 'title_pr15 w-400px',
          title: '❗️해당 품목의 필수 항목을 입력하세요.',
          contents: `수정 시 ${missingFields.join(', ')}${particle} 필수입력 입니다.`,
          type: 'alert',
          depth: 2,
        });
      }
      return;
    }

    const categoryList = [
      formData.category1,
      formData.category2,
      formData.category3,
    ];

    for (const category of categoryList) {
      if (!category) continue;

      const result = checkBraceStructure(category);

      if (result.hasInvalidBrace) {
        handleModal({
          isOpen: true,
          title: '❗️카테고리 형식 오류',
          contents: `${category}는 잘못된 형식입니다.\n 다시 한 번 확인해주세요.`,
          type: 'alert',
          depth: 2,
        });
        return;
      }

      if (result.hasNestedBrace) {
        handleModal({
          isOpen: true,
          title: '❗️카테고리 형식 오류',
          contents: '중괄호는 한 단계까지만 사용할 수 있습니다.',
          type: 'alert',
          depth: 2,
        });
        return;
      }
    }

    const catEq = (a: unknown, b: unknown) =>
      (a == null ? '' : String(a)).trim() ===
      (b == null ? '' : String(b)).trim();
    if (
      !catEq(formData.category1, categories?.category1) ||
      !catEq(formData.category2, categories?.category2) ||
      !catEq(formData.category3, categories?.category3)
    ) {
      handleModal({
        isOpen: true,
        className: 'title_pr15 w-400px',
        title: '❗️카테고리를 수정하였습니다.',
        contents: (
          <>
            <span className='point modal_point ft-16px'>
              수정된 항목의 지급수량은 변동되지 않습니다.
            </span>
            <br />
            전혀 다른 품목이라면 신규로 등록하는 것을 권장합니다.
            <br />
            자세한 내용은 메뉴얼을 참고하세요.
          </>
        ),
        type: 'select',
        callback: () => {
          patchMaterial(
            { ...formData, siteId: site?.siteId ?? null },
            {
              onSuccess: (res) => {
                if (String(res?.data?.code) === '0000' && res?.status === 200) {
                  resetModal(1);
                  qc.invalidateQueries({
                    queryKey: ['getMaterialLatestUpdateList'],
                  });
                }
              },
            },
          );
        },
        depth: 2,
      });
      return;
    }

    handleModal({
      isOpen: true,
      contents: '자재 정보를 수정하시겠습니까?',
      type: 'select',
      depth: 2,
      callback: () => {
        patchMaterial(formData, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              resetModal(1);
              qc.invalidateQueries({
                queryKey: ['getMaterialLatestUpdateList'],
              });
              console.log('onSubmit', formData);
            }
          },
        });
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='modal_body'>
        <div className='table_wrap'>
          <table className='my_table col_table modal_table'>
            <colgroup>
              <col style={{ width: '110px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '110px' }} />
              <col style={{ width: '' }} />
            </colgroup>
            <tbody>
              <tr>
                <th>
                  자재구분<span className='required'>*</span>
                </th>
                <td>
                  <CustomSelectUc
                    control={control}
                    options={[
                      { value: '1', label: '주자재' },
                      { value: '2', label: '소모자재 및 기타' },
                    ]}
                    name='materialTypeId'
                    className=''
                    disabled={role !== 3}
                  />
                </td>
                <th>
                  지급구분<span className='required'>*</span>
                </th>
                <td>
                  <CustomSelectUc
                    control={control}
                    options={[
                      { value: '1', label: '지급' },
                      { value: '2', label: '미지급' },
                    ]}
                    name='supplyTypeId'
                    className=''
                    disabled={role !== 3}
                  />
                </td>
              </tr>
              <tr>
                <th>
                  카테고리1<span className='required'>*</span>
                </th>
                <td colSpan={3}>
                  <input
                    type='text'
                    className='my_input'
                    {...register('category1')}
                    disabled={role !== 3}
                  />
                </td>
              </tr>
              <tr>
                <th>카테고리2</th>
                <td colSpan={3}>
                  <input
                    type='text'
                    className='my_input'
                    {...register('category2')}
                    disabled={role !== 3}
                  />
                </td>
              </tr>
              <tr>
                <th>카테고리3</th>
                <td colSpan={3}>
                  <input
                    type='text'
                    className='my_input'
                    {...register('category3')}
                    disabled={role !== 3}
                  />
                </td>
              </tr>
              <tr>
                <th>
                  품명<span className='required'>*</span>
                </th>
                <td colSpan={3}>
                  <input
                    type='text'
                    className='my_input'
                    {...register('productName')}
                    disabled={role !== 3}
                  />
                </td>
              </tr>
              <tr>
                <th>재질,규격</th>
                <td colSpan={3}>
                  <input
                    type='text'
                    className='my_input'
                    {...register('spec')}
                    disabled={role !== 3}
                  />
                </td>
              </tr>
              <tr>
                <th>스펙1</th>
                <td colSpan={3}>
                  <input
                    type='text'
                    className='my_input'
                    {...register('spec1')}
                    disabled={role !== 3}
                  />
                </td>
              </tr>
              <tr>
                <th>스펙2</th>
                <td colSpan={3}>
                  <input
                    type='text'
                    className='my_input'
                    {...register('spec2')}
                    disabled={role !== 3}
                  />
                </td>
              </tr>
              <tr>
                <th>스펙3</th>
                <td colSpan={3}>
                  <input
                    type='text'
                    className='my_input'
                    {...register('spec3')}
                    disabled={role !== 3}
                  />
                </td>
              </tr>
              <tr>
                <th>사이즈</th>
                <td>
                  <input
                    type='text'
                    className='my_input'
                    {...register('size')}
                    disabled={role !== 3}
                  />
                </td>
                <th>
                  단위<span className='required'>*</span>
                </th>
                <td>
                  <input
                    type='text'
                    className='my_input'
                    {...register('unit')}
                    disabled={role !== 3}
                  />
                </td>
              </tr>
              <tr>
                <th>단가</th>
                <td>
                  <Controller
                    control={control}
                    name='unitPrice'
                    render={({ field }) => (
                      <input
                        type='text'
                        className='my_input t-right'
                        value={formatComma(field.value)}
                        disabled={role !== 3}
                        onChange={(e) => {
                          const raw = unformatNumber(e.target.value);

                          if (!/^\d*$/.test(raw)) return; // 숫자만 허용

                          field.onChange(raw); // form에는 숫자값만 저장
                        }}
                      />
                    )}
                  />
                </td>
                <th></th>
                <td></td>
              </tr>
              <tr>
                <th>초기수량</th>
                <td>
                  <Controller
                    control={control}
                    name='initialQty'
                    render={({ field }) => (
                      <input
                        type='text'
                        className='my_input t-right'
                        value={formatComma(field.value)}
                        disabled={role !== 3}
                        onChange={(e) => {
                          const raw = unformatNumber(e.target.value);

                          if (!/^\d*$/.test(raw)) return; // 숫자만 허용

                          field.onChange(raw); // form에는 숫자값만 저장
                        }}
                      />
                    )}
                  />
                </td>
                <th>지급 수량</th>
                <td>
                  <Controller
                    control={control}
                    name='totalQty'
                    render={({ field }) => (
                      <input
                        type='text'
                        className='my_input t-right t-red'
                        value={formatComma(field.value)}
                        disabled
                        onChange={(e) => {
                          const raw = unformatNumber(e.target.value);

                          if (!/^\d*$/.test(raw)) return; // 숫자만 허용

                          field.onChange(raw); // form에는 숫자값만 저장
                        }}
                      />
                    )}
                  />
                </td>
              </tr>
              <tr>
                <th>거래처</th>
                <td colSpan={3}>
                  <input
                    type='text'
                    className='my_input'
                    {...register('vendors')}
                    disabled={role !== 3}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <footer className='modal_footer'>
        <div className='flex_row_between'>
          <p
            className='ml-5px mt-5px'
            style={{
              justifyContent: 'center',
            }}
          >
            <span className='required'>*</span>&nbsp;는&nbsp;
            <strong className='bold'>필수</strong>&nbsp;입력 항목입니다.
          </p>
          <TotalBtn
            btnText='수정'
            className='grey1'
            onClick={handleSubmit(onSubmit)}
            disabled={role !== 3}
          />
        </div>
      </footer>
    </form>
  );
};

export default MaterialDataModal;
