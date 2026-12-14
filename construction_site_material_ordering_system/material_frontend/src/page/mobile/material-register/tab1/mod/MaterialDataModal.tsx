import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import CustomSelectUc from '../../../../../common/components/selectbox/CustomSelectUc';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import { usePatchMaterial } from '../../../../../hooks/material/usePatchMaterial';
import {
  GetMaterialForm,
  PatchMaterialApiForm,
} from '../../../../../interface/material';

const MaterialDataModal = ({ data }: { data: GetMaterialForm }) => {
  const qc = useQueryClient();
  const { role } = useRole();
  const { handleModal, resetModal } = useModal();

  const [categories, setCategories] = useState<{
    category1: string;
    category2: string;
    category3: string;
  } | null>({
    category1: data?.category1,
    category2: data?.category2,
    category3: data?.category3,
  });

  const { control, register, handleSubmit } = useForm<PatchMaterialApiForm>({
    defaultValues: {
      ...data,
      materialTypeId:
        data?.typeName === '주자재'
          ? '1'
          : data?.typeName === '기초자재'
            ? '2'
            : data?.typeName === '소모자재'
              ? '3'
              : '',
      supplyTypeId:
        data?.supplyName === '지급'
          ? '1'
          : data?.supplyName === '미지급'
            ? '2'
            : '',
      spec1: data?.specDetail1,
      spec2: data?.specDetail2,
      spec3: data?.specDetail3,
    },
  });

  const { mutate: patchMaterial } = usePatchMaterial();

  const onSubmit = (formData: PatchMaterialApiForm) => {
    if (
      formData.category1 !== categories?.category1 ||
      formData.category2 !== categories?.category2 ||
      formData.category3 !== categories?.category3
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
              <col style={{ width: '100px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '' }} />
            </colgroup>
            <tbody>
              <tr>
                <th>자재구분</th>
                <td>
                  <CustomSelectUc
                    control={control}
                    options={[
                      { value: '1', label: '주자재' },
                      { value: '2', label: '기초자재' },
                      { value: '3', label: '소모자재' },
                    ]}
                    name='materialTypeId'
                    className=''
                    disabled={role !== 3}
                  />
                </td>
                <th>지급구분</th>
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
                <th>카테고리1</th>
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
                <th>품명</th>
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
                <th>단위</th>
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
                  <input
                    type='text'
                    className='my_input t-right'
                    {...register('unitPrice')}
                    disabled={role !== 3}
                  />
                </td>
                <th></th>
                <td></td>
              </tr>
              <tr>
                <th>초기수량</th>
                <td>
                  <input
                    type='text'
                    className='my_input'
                    {...register('initialQty')}
                    disabled={role !== 3}
                  />
                </td>
                <th>지급 수량</th>
                <td>
                  <input
                    type='text'
                    className='my_input t-red'
                    disabled
                    {...register('totalQty')}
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
        <div className='flex_end'>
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
