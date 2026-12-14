import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useRef } from 'react';
import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import CustomSelectUc from '../../../../../common/components/selectbox/CustomSelectUc';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import { useSitePermissions } from '../../../../../common/hooks/useSitePermissions';
import { formatComma } from '../../../../../common/utils/formatComma';
import { formatExposureFieldForInput } from '../../../../../common/utils/formatExposureValue';
import {
  hasItemChangeCategoryValue,
  isItemChangeCategory2Disabled,
  isItemChangeCategory3Disabled,
  isItemChangeProductSelectDisabled,
} from '../../../../../common/utils/itemChangeCategoryDisable';
import { useGetMaterialSearchCategory } from '../../../../../hooks/material/useGetMaterialSearchCategory';
import { useGetMaterialSearchMaterial } from '../../../../../hooks/material/useGetMaterialSearchMaterial';
import { usePatchMaterialRequestProductId } from '../../../../../hooks/material/usePatchMaterialRequestProductId';
import { GetMaterialRequestDetailIdForm } from '../../../../../interface/material';

const ItemChangeModal = ({
  id,
  siteId,
  getMaterialRequestDetailId,
}: {
  id: number;
  siteId: number | null;
  getMaterialRequestDetailId: GetMaterialRequestDetailIdForm;
}) => {
  const qc = useQueryClient();
  const { role } = useRole();
  const { viewPrice } = useSitePermissions();
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { register, control, handleSubmit, watch, setValue, getValues } =
    useForm<any>({
      defaultValues: getMaterialRequestDetailId,
    });

  // 선택한 카테고리
  const category1 = watch('category1');
  const category2 = watch('category2');
  const category3 = watch('category3');

  const materialId = watch('materialId');

  // 최초 언마운트 구분
  const isInitialRender = useRef(true);

  const { data: categoryList1 } = useGetMaterialSearchCategory(
    {
      siteId: siteId,
      keyword: '',
      category1: null,
      category2: null,
      categoryIndex: '1',
      searchFail: 'false',
    },
    null,
    'item',
  );

  const { data: categoryList2 } = useGetMaterialSearchCategory(
    {
      siteId: siteId,
      keyword: '',
      category1: category1,
      category2: null,
      categoryIndex: '2',
      searchFail: 'false',
    },
    null,
    'item',
  );

  const { data: categoryList3 } = useGetMaterialSearchCategory(
    {
      siteId: siteId,
      keyword: '',
      category1: category1,
      category2: category2,
      categoryIndex: '3',
      searchFail: 'false',
    },
    null,
    'item',
  );

  const { mutate: patchMaterialRequestProductId } =
    usePatchMaterialRequestProductId();

  // const ctList1 = categoryList1?.map((item: { categoryName: string }) => ({
  //   value: item.categoryName,
  //   label: item.categoryName,
  // }));

  const buildCategoryOptions = (
    list: { category: string | null }[] | undefined,
    { allowEmpty }: { allowEmpty: boolean },
  ) => {
    if (!list) return [];

    const mapped = list
      .filter((item) =>
        allowEmpty ? true : item.category !== '' && item.category !== null,
      )
      .map((item) => ({
        value: item.category ?? '',
        label: item.category ?? '',
      }));

    // category2,3 전용: 값 없음 처리
    if (allowEmpty) {
      const hasEmpty = mapped.some((v) => v.value === '');

      const cleaned = mapped
        .filter((v) => v.value !== '')
        .sort((a, b) =>
          a.label.localeCompare(b.label, 'ko', {
            numeric: true,
            sensitivity: 'base',
          }),
        );

      return hasEmpty ? [{ value: '', label: '-' }, ...cleaned] : cleaned;
    }

    return mapped;
  };
  const ctList1 = useMemo(() => {
    return buildCategoryOptions(categoryList1, { allowEmpty: false });
  }, [categoryList1]);
  const ctList2 = useMemo(() => {
    return buildCategoryOptions(categoryList2, { allowEmpty: true });
  }, [categoryList2]);
  const ctList3 = useMemo(() => {
    return buildCategoryOptions(categoryList3, { allowEmpty: true });
  }, [categoryList3]);

  const { data: getMaterialSearchMaterial } = useGetMaterialSearchMaterial({
    siteId: siteId,
    productName: '',
    keyword: '',
    category1: category1,
    category2: category2,
    category3: category3,
    searchFail: 'false',
  });

  useEffect(() => {
    if (isInitialRender.current) return;
    setValue('category2', null);
    setValue('category3', null);
    setValue('materialId', null);
    handleResetSetValue();
  }, [category1]);

  useEffect(() => {
    if (isInitialRender.current) return;
    setValue('category3', null);
    setValue('materialId', null);
    handleResetSetValue();
  }, [category2]);

  useEffect(() => {
    if (isInitialRender.current) return;
    setValue('materialId', null);
    handleResetSetValue();
  }, [category3]);

  useEffect(() => {
    if (ctList2?.length === 1) {
      setValue('category2', ctList2[0].value);
    }

    if (ctList3?.length === 1) {
      setValue('category3', ctList3[0].value);
    }

    if (getMaterialSearchMaterial?.length === 1) {
      setValue('materialId', getMaterialSearchMaterial[0].materialId);
    }
  }, [ctList2, ctList3, getMaterialSearchMaterial]);

  useEffect(() => {
    if (!materialId) return;
    const selectedMaterial = getMaterialSearchMaterial?.find(
      (item: any) => item.materialId === materialId,
    );
    if (selectedMaterial) {
      setValue('typeName', selectedMaterial?.typeName);
      setValue('supplyName', selectedMaterial?.supplyName);
      setValue('spec', selectedMaterial?.spec);
      setValue('specDetail1', selectedMaterial?.specDetail1);
      setValue('specDetail2', selectedMaterial?.specDetail2);
      setValue('specDetail3', selectedMaterial?.specDetail3);
      setValue('size', selectedMaterial?.size);
      setValue('unit', selectedMaterial?.unit);
      setValue('vendors', selectedMaterial?.vendors);
      setValue(
        'unitPrice',
        formatExposureFieldForInput(selectedMaterial?.unitPrice, viewPrice),
      );
    }
  }, [materialId, getMaterialSearchMaterial]);

  const searchOptions =
    getMaterialSearchMaterial?.map((item: any) => ({
      value: item.materialId,
      label: item.productName,
    })) ?? [];

  const handleResetSetValue = () => {
    setValue('typeName', '');
    setValue('supplyName', '');
    setValue('spec', '');
    setValue('specDetail1', '');
    setValue('specDetail2', '');
    setValue('specDetail3', '');
    setValue('size', '');
    setValue('unit', '');
    setValue('vendors', '');
    setValue('unitPrice', '');
  };

  const resetMaterialFields = () => {
    setValue('materialId', null);
    setValue('typeName', '');
    setValue('supplyName', '');
    setValue('spec', '');
    setValue('specDetail1', '');
    setValue('specDetail2', '');
    setValue('specDetail3', '');
    setValue('size', '');
    setValue('unit', '');
    setValue('vendors', '');
    setValue('unitPrice', '');
  };

  useEffect(() => {
    isInitialRender.current = false;
  }, []);

  const onSubmit = (data: GetMaterialRequestDetailIdForm) => {
    if (!data?.materialId) {
      handleModal({
        isOpen: true,
        contents: '수정할 자재를 선택해주세요.',
        type: 'alert',
        depth: 3,
      });
      return;
    }

    if (
      getValues().supplyName === '미지정' &&
      getValues().typeName === '신규'
    ) {
      if (role === 3) {
        handleModal({
          isOpen: true,
          className: 'title_pr15',
          title: '❗️신규 품목을 선택하셨습니다.',
          contents:
            '지급 대상 여부를 선택해야 합니다.\n 자재 data 페이지로 이동하시겠습니까?',
          type: 'select',
          depth: 3,
          callback: () => {
            goToNavigation(
              'material-register/tab-1',
              { id: getValues().materialId },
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
        depth: 3,
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '품목 변경',
      contents: '해당 품목으로 수정하시겠습니까?',
      type: 'select',
      depth: 3,
      callback: () => {
        patchMaterialRequestProductId(
          {
            id: id,
            materialId: data?.materialId,
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                qc.invalidateQueries({
                  queryKey: ['getMaterialRequest'],
                });
                resetModal(2);
              }
            },
          },
        );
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
                  {/* <CustomSelectUc
                    options={[{ value: 'option1', label: '주자재' }]}
                    // onSelect={handleSelect}
                    control={control}
                    name='option1'
                    className=''
                    disabled
                  /> */}
                  <input
                    type='text'
                    className='my_input'
                    disabled
                    {...register('typeName')}
                  />
                </td>
                <th>지급구분</th>
                <td>
                  {/* <CustomSelectUc
                    options={[{ value: 'option1', label: '구분' }]}
                    // onSelect={handleSelect}
                    control={control}
                    name='option1'
                    className=''
                    disabled
                  /> */}
                  <input
                    type='text'
                    className='my_input'
                    disabled
                    {...register('supplyName')}
                  />
                </td>
              </tr>
              <tr>
                <th>카테고리1</th>
                <td colSpan={3}>
                  <CustomSelectUc
                    control={control}
                    name='category1'
                    options={ctList1 || []}
                  />
                </td>
              </tr>
              <tr>
                <th>카테고리2</th>
                <td colSpan={3}>
                  <CustomSelectUc
                    control={control}
                    name='category2'
                    options={ctList2 || []}
                    disabled={isItemChangeCategory2Disabled({
                      parentLevelComplete: Boolean(category1),
                      categoryValue: category2,
                      deeperCategoryValue: category3,
                      optionsLength: ctList2?.length,
                    })}
                  />
                </td>
              </tr>
              <tr>
                <th>카테고리3</th>
                <td colSpan={3}>
                  <CustomSelectUc
                    control={control}
                    name='category3'
                    options={ctList3 || []}
                    disabled={isItemChangeCategory3Disabled({
                      parentLevelComplete:
                        hasItemChangeCategoryValue(category2),
                      categoryValue: category3,
                      optionsLength: ctList3?.length,
                    })}
                  />
                </td>
              </tr>
              <tr>
                <th>품명</th>
                <td colSpan={3}>
                  <CustomSelectUc
                    options={searchOptions}
                    // onSelect={handleSelect}
                    control={control}
                    name='materialId'
                    className=''
                    disabled={isItemChangeProductSelectDisabled({
                      category1,
                      category2,
                      category3,
                      ctList2Length: ctList2?.length ?? 0,
                      ctList3Length: ctList3?.length ?? 0,
                      searchOptionsLength: searchOptions.length,
                      materialId,
                    })}
                  />
                </td>
              </tr>
              <tr>
                <th>재질,규격</th>
                <td colSpan={3}>
                  <input
                    type='text'
                    className='my_input'
                    disabled
                    {...register('spec')}
                  />
                </td>
              </tr>
              <tr>
                <th>스펙1</th>
                <td colSpan={3}>
                  <input
                    type='text'
                    className='my_input'
                    disabled
                    {...register('specDetail1')}
                  />
                </td>
              </tr>
              <tr>
                <th>스펙2</th>
                <td colSpan={3}>
                  <input
                    type='text'
                    className='my_input'
                    disabled
                    {...register('specDetail2')}
                  />
                </td>
              </tr>
              <tr>
                <th>스펙3</th>
                <td colSpan={3}>
                  <input
                    type='text'
                    className='my_input'
                    disabled
                    {...register('specDetail3')}
                  />
                </td>
              </tr>
              <tr>
                <th>사이즈</th>
                <td>
                  {/* <CustomSelectUc
                    options={[{ value: 'option1', label: '80A' }]}
                    // onSelect={handleSelect}
                    control={control}
                    name='option1'
                    className=''
                    disabled
                  /> */}
                  <input
                    type='text'
                    className='my_input'
                    {...register('size')}
                    disabled
                  />
                </td>
                <th>단위</th>
                <td>
                  <input
                    type='text'
                    className='my_input'
                    disabled
                    {...register('unit')}
                  />
                </td>
              </tr>
              <tr>
                <th>거래처</th>
                <td>
                  {/* <CustomSelect
                    // onSelect={handleSelect}
                    options={[
                      {
                        value: getValues('vendors'),
                        label: getValues('vendors'),
                      },
                    ]}
                    defaultValue={getValues('vendors')}
                    className=''
                    disabled
                  /> */}
                  <input
                    type='text'
                    className='my_input'
                    disabled
                    {...register('vendors')}
                  />
                </td>
                <th>단가</th>
                <td>
                  <input
                    type='text'
                    className='my_input t-right'
                    disabled
                    {...register('unitPrice')}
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
            btnText='변경완료'
            className='color1'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </footer>
    </form>
  );
};

export default ItemChangeModal;
