import { useEffect, useMemo, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import CustomSelectUc from '../../../../../common/components/selectbox/CustomSelectUc';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import { useSitePermissions } from '../../../../../common/hooks/useSitePermissions';
import { getExperienceMaterialRegisterTab1Path } from '../../../../../common/experience/experienceMaterialRegisterPath';
import {
  useExperienceGetMaterialSearchCategory,
  useExperienceGetMaterialSearchMaterial,
} from '../../../../../common/experience/materialSearchExperienceHooks';
import {
  buildExperienceCategorySelectOptions,
  resolveExperienceDetailCategoriesForForm,
} from '../../../../../common/experience/experienceCategorySelect';
import { formatComma } from '../../../../../common/utils/formatComma';
import { formatExposureFieldForInput } from '../../../../../common/utils/formatExposureValue';
import {
  hasItemChangeCategoryValue,
  isItemChangeCategory2Disabled,
  isItemChangeCategory3Disabled,
  isItemChangeProductSelectDisabled,
} from '../../../../../common/utils/itemChangeCategoryDisable';
import { useExperiencePatchMaterialRequestProductId } from '../../_local/materialRequestExperienceHooks';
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
  const { pathname } = useLocation();
  const { role } = useRole();
  const { viewPrice } = useSitePermissions();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { register, control, handleSubmit, watch, setValue, getValues, reset } =
    useForm<any>({
      defaultValues: getMaterialRequestDetailId,
    });

  const detailSyncKey = `${getMaterialRequestDetailId?.materialId ?? ''}|${getMaterialRequestDetailId?.category1 ?? ''}|${getMaterialRequestDetailId?.category2 ?? ''}|${getMaterialRequestDetailId?.category3 ?? ''}|${getMaterialRequestDetailId?.productName ?? ''}`;
  const prevDetailKey = useRef<string | null>(null);
  useEffect(() => {
    if (prevDetailKey.current === detailSyncKey) return;
    prevDetailKey.current = detailSyncKey;
    const formCats = resolveExperienceDetailCategoriesForForm(
      siteId,
      getMaterialRequestDetailId?.category1,
      getMaterialRequestDetailId?.category2,
      getMaterialRequestDetailId?.category3,
      getMaterialRequestDetailId?.materialId,
    );
    reset({ ...getMaterialRequestDetailId, ...formCats });
  }, [detailSyncKey, getMaterialRequestDetailId, reset, siteId]);

  // 선택한 카테고리
  const category1 = watch('category1');
  const category2 = watch('category2');
  const category3 = watch('category3');

  const materialId = watch('materialId');

  // 최초 언마운트 구분
  const isInitialRender = useRef(true);
  const userEditedCategoryRef = useRef(false);
  const lastSyncedMaterialIdRef = useRef<number | null>(null);

  const { data: categoryList1 } = useExperienceGetMaterialSearchCategory(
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

  const { data: categoryList2 } = useExperienceGetMaterialSearchCategory(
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

  const { data: categoryList3 } = useExperienceGetMaterialSearchCategory(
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
    useExperiencePatchMaterialRequestProductId();

  // const ctList1 = categoryList1?.map((item: { categoryName: string }) => ({
  //   value: item.categoryName,
  //   label: item.categoryName,
  // }));

  const ctList1 = useMemo(
    () =>
      buildExperienceCategorySelectOptions(categoryList1, {
        allowEmpty: false,
      }),
    [categoryList1],
  );
  const ctList2 = useMemo(
    () =>
      buildExperienceCategorySelectOptions(categoryList2, { allowEmpty: true }),
    [categoryList2],
  );
  const ctList3 = useMemo(
    () =>
      buildExperienceCategorySelectOptions(categoryList3, { allowEmpty: true }),
    [categoryList3],
  );

  const { data: getMaterialSearchMaterial } =
    useExperienceGetMaterialSearchMaterial({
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
    userEditedCategoryRef.current = true;
    setValue('category2', '');
    setValue('category3', '');
    setValue('materialId', null);
    handleResetSetValue();
  }, [category1]);

  useEffect(() => {
    if (isInitialRender.current) return;
    userEditedCategoryRef.current = true;
    setValue('category3', '');
    setValue('materialId', null);
    handleResetSetValue();
  }, [category2]);

  useEffect(() => {
    if (isInitialRender.current) return;
    userEditedCategoryRef.current = true;
    setValue('materialId', null);
    handleResetSetValue();
  }, [category3]);

  useEffect(() => {
    if (!materialId) {
      lastSyncedMaterialIdRef.current = null;
      return;
    }

    const numericMaterialId = Number(materialId);
    if (
      userEditedCategoryRef.current &&
      lastSyncedMaterialIdRef.current === numericMaterialId
    ) {
      return;
    }

    const selectedMaterial = getMaterialSearchMaterial?.find(
      (item: any) => item.materialId === materialId,
    );
    if (!selectedMaterial) return;

    lastSyncedMaterialIdRef.current = numericMaterialId;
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

  const handleCategory1Select = () => {
    if (isInitialRender.current) return;
    userEditedCategoryRef.current = true;
    setValue('category2', '');
    setValue('category3', '');
    setValue('materialId', null);
    lastSyncedMaterialIdRef.current = null;
    handleResetSetValue();
  };

  const handleCategory2Select = () => {
    if (isInitialRender.current) return;
    userEditedCategoryRef.current = true;
    setValue('category3', '');
    setValue('materialId', null);
    lastSyncedMaterialIdRef.current = null;
    handleResetSetValue();
  };

  const handleCategory3Select = () => {
    if (isInitialRender.current) return;
    userEditedCategoryRef.current = true;
    setValue('materialId', null);
    lastSyncedMaterialIdRef.current = null;
    handleResetSetValue();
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
            localStorage.setItem('modalOpen', 'true');
            goToNavigation(
              getExperienceMaterialRegisterTab1Path(pathname),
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
        patchMaterialRequestProductId({
          id: id,
          materialId: data?.materialId,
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
                    onOptionSelect={handleCategory1Select}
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
                    onOptionSelect={handleCategory2Select}
                    disabled={isItemChangeCategory2Disabled({
                      parentLevelComplete: Boolean(category1?.trim()),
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
                    onOptionSelect={handleCategory3Select}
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
            disabled
          />
        </div>
      </footer>
    </form>
  );
};

export default ItemChangeModal;
