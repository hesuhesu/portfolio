import { useEffect, useMemo, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import ModalBtn from '../../../../../common/components/basic/ModalBtn';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import CustomSelectUc from '../../../../../common/components/selectbox/CustomSelectUc';
import { useModal } from '../../../../../common/hooks/useModal';
import { useSitePermissions } from '../../../../../common/hooks/useSitePermissions';
import { checkBraceStructure } from '../../../../../common/utils/checkBraceStructure';
import { formatComma } from '../../../../../common/utils/formatComma';
import {
  formatExposureFieldForInput,
  resolveExposureFieldText,
} from '../../../../../common/utils/formatExposureValue';
import { unformatNumber } from '../../../../../common/utils/unformatNumber';
import { parsingCategoryList } from '../../../../../common/utils/parsingCategoryList';
import { buildDirectInputCategoryPayload } from '../../../../../common/utils/formatRequestCategoryDisplay';
import { ExperienceMaterialSearchPickList } from '../../../../../common/experience/ExperienceMaterialSearchPickList';
import type { GetMaterialSearchMaterialForm } from '../../../../../interface/material';
import {
  useExperienceGetMaterialSearchCategory,
  useExperienceGetMaterialSearchMaterial,
} from '../../../../../common/experience/materialSearchExperienceHooks';
import {
  buildExperienceRocketSearchCategoryOptions,
  experienceCategoryDisplayLabel,
  resolveExperienceDetailCategoriesForForm,
} from '../../../../../common/experience/experienceCategorySelect';

const DIRECT_1 = '*-/*1';
const DIRECT_2 = '*-/*2';
const DIRECT_3 = '*-/*3';

interface ItemType {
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

interface SelectMaterialType {
  materialId: number | null;
  category1: string;
  category2: string;
  category3: string;
  productName: string;
  unit: string;
  unitPrice: string;
}

const normalizeSelectMaterial = (
  row: SelectMaterialType,
): SelectMaterialType => ({
  ...row,
  category1: row.category1 ?? '',
  category2: row.category2 ?? '',
  category3: row.category3 ?? '',
});

type InputMode = 'search' | 'direct';

const MaterialRequestDetailModal = ({
  onConfirm,
  siteId,
  defaultValue,
  onChange,
}: {
  onConfirm: (item: ItemType) => void;
  siteId: number | null;
  defaultValue?: any;
  onChange?: (item: any) => void;
}) => {
  const { handleModal, resetModal } = useModal();
  const { viewPrice } = useSitePermissions();

  const { register, control, handleSubmit, watch, setValue, reset, getValues } =
    useForm<any>();

  const [mode, setMode] = useState<InputMode>('search');

  // 선택한 카테고리
  const category1 = watch('category1');
  const category2 = watch('category2');
  const category3 = watch('category3');

  const [selectMaterial, setSelectMaterial] =
    useState<SelectMaterialType | null>(null);

  const [notFound, setNotFound] = useState<boolean>(false);

  const [lastKeyType, setLastKeyType] = useState<'backspace' | 'other'>(
    'other',
  );
  const hasBackspaceRef = useRef(false);
  const [debouncedHasBackspace, setDebouncedHasBackspace] = useState(false);

  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [debouncedKeyword, setDebouncedKeyword] = useState<string>('');
  const [debouncedKeyType, setDebouncedKeyType] = useState(lastKeyType);

  const [directDepth, setDirectDepth] = useState<1 | 2 | 3 | null>(null);

  // api 를 위한 카테고리 상태

  const { data: categoryList1 } = useExperienceGetMaterialSearchCategory(
    {
      siteId,
      keyword: debouncedKeyword,
      category1: null,
      category2: null,
      categoryIndex: '1',
      searchFail: debouncedHasBackspace ? 'true' : 'false',
    },
    mode === 'direct' ? directDepth : null,
    'register',
  );
  const { data: categoryList2 } = useExperienceGetMaterialSearchCategory(
    {
      siteId,
      keyword: debouncedKeyword,
      category1,
      category2: null,
      categoryIndex: '2',
      searchFail: debouncedHasBackspace ? 'true' : 'false',
    },
    mode === 'direct' ? directDepth : null,
    'register',
  );
  const { data: categoryList3 } = useExperienceGetMaterialSearchCategory(
    {
      siteId,
      keyword: debouncedKeyword,
      category1,
      category2,
      categoryIndex: '3',
      searchFail: debouncedHasBackspace ? 'true' : 'false',
    },
    null,
    'register',
  );

  const { data: getMaterialSearchMaterial } =
    useExperienceGetMaterialSearchMaterial(
      {
        siteId,
        // productName: debouncedKeyword,
        keyword: debouncedKeyword,
        category1: category1,
        category2: category2,
        category3: category3,
        searchFail: debouncedHasBackspace ? 'true' : 'false',
      },
      mode === 'direct' ? false : true,
    );

  const isCategorySet = useMemo(
    () =>
      category1 != null &&
      category1 !== undefined &&
      category2 != null &&
      category2 !== undefined &&
      category3 != null &&
      category3 !== undefined,
    [category1, category2, category3],
  );

  // const ctList1 = useMemo(() => {
  //   const base = toOptions(categoryList1, 1);

  //   if (defaultValue?.materialId === 'nope') {
  //     return ensureOption(base, defaultValue?.category1);
  //   }

  //   return base;
  // }, [categoryList1]);
  // const ctList2 = useMemo(() => {
  //   const base = toOptions(categoryList2, 2);

  //   if (defaultValue?.materialId === 'nope') {
  //     return ensureOption(base, defaultValue?.category2);
  //   }

  //   return base;
  // }, [categoryList2]);
  // const ctList3 = useMemo(() => {
  //   const base = toOptions(categoryList3, 3);

  //   if (defaultValue?.materialId === 'nope') {
  //     return ensureOption(base, defaultValue?.category3);
  //   }

  //   return base;
  // }, [categoryList3]);

  const ctList1 = useMemo(
    () =>
      buildExperienceRocketSearchCategoryOptions(categoryList1, 1, mode, {
        d1: DIRECT_1,
        d2: DIRECT_2,
        d3: DIRECT_3,
      }),
    [categoryList1, mode],
  );
  const ctList2 = useMemo(
    () =>
      buildExperienceRocketSearchCategoryOptions(categoryList2, 2, mode, {
        d1: DIRECT_1,
        d2: DIRECT_2,
        d3: DIRECT_3,
      }),
    [categoryList2, mode],
  );
  const ctList3 = useMemo(
    () =>
      buildExperienceRocketSearchCategoryOptions(categoryList3, 3, mode, {
        d1: DIRECT_1,
        d2: DIRECT_2,
        d3: DIRECT_3,
      }),
    [categoryList3, mode],
  );

  const isInitializingRef = useRef(false);

  /** 카테고리2·3에 실질 값이 없고 '-'만 있으면 빈 문자열로 맞춰 품목 검색·단일 자재 자동선택까지 이어짐 */
  useEffect(() => {
    if (mode !== 'search') return;
    if (isInitializingRef.current) return;

    const sel2 = (ctList2 ?? []).filter((o) => o.value !== DIRECT_2);
    if (sel2.length === 1 && sel2[0].value === '' && category2 === null) {
      setValue('category2', '');
    }

    const sel3 = (ctList3 ?? []).filter((o) => o.value !== DIRECT_3);
    if (sel3.length === 1 && sel3[0].value === '' && category3 === null) {
      setValue('category3', '');
    }
  }, [mode, ctList2, ctList3, category2, category3, setValue]);

  const defaultDirectRef = useRef<any>(null);

  useEffect(() => {
    if (!defaultValue) return;

    isInitializingRef.current = true;

    const formCats = resolveExperienceDetailCategoriesForForm(
      siteId,
      defaultValue.category1,
      defaultValue.category2,
      defaultValue.category3,
      defaultValue.materialId === 'nope' ? null : defaultValue.materialId,
    );

    reset({ ...defaultValue, ...formCats });

    if (defaultValue.materialId === 'nope') {
      setMode('direct');
      setDirectDepth(defaultValue.directDepth ?? 1);
      setSearchKeyword(defaultValue.keyword ?? '');
      setDebouncedKeyword(defaultValue.keyword ?? '');

      setTimeout(() => {
        isInitializingRef.current = false;
      }, 0);
      return;
    } else {
      setSelectMaterial(
        normalizeSelectMaterial({
          materialId: defaultValue.materialId,
          category1: formCats.category1,
          category2: formCats.category2,
          category3: formCats.category3,
          productName: defaultValue.productName,
          unit: defaultValue.unit,
          unitPrice: defaultValue.unitPrice,
        }),
      );

      setSearchKeyword(defaultValue.keyword ?? '');
      setDebouncedKeyword(defaultValue.keyword ?? '');
    }

    setTimeout(() => {
      isInitializingRef.current = false;
    }, 0);
  }, [defaultValue, reset]);

  useEffect(() => {
    if (!defaultDirectRef.current) return;

    const v = defaultDirectRef.current;

    if (v.directDepth >= 2 && v.category1 && ctList1.length) {
      setValue('category1', v.category1);
    }

    if (v.directDepth >= 3 && v.category2 && ctList2.length) {
      setValue('category2', v.category2);
    }

    defaultDirectRef.current = null;
  }, [ctList1, ctList2]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const isBackspace = (() => {
        const prev = prevKeywordRef.current;
        const curr = searchKeyword;

        // 1. 길이 줄어듦 → 삭제
        if (curr.length < prev.length) return true;

        // 2. 길이는 같거나 늘었는데 이전 문자열이 유지되지 않음 → 일부 삭제 후 입력
        if (!curr.startsWith(prev)) return true;

        return false;
      })();

      setDebouncedKeyword(searchKeyword);
      setDebouncedHasBackspace(isBackspace);

      prevKeywordRef.current = searchKeyword;
    }, 200);

    return () => clearTimeout(timer);
  }, [searchKeyword]);

  // useEffect(() => {
  //   if (!debouncedKeyword) {
  //     setNotFound(false);
  //     return;
  //   }

  //   setValue('category1', null);
  //   setValue('category2', null);
  //   setValue('category3', null);
  //   setValue('materialId', null);
  // }, [debouncedKeyword]);

  useEffect(() => {
    if (!debouncedKeyword) {
      setNotFound(false);
      return;
    }
    setNotFound(categoryList1?.length === 0);
  }, [categoryList1, debouncedKeyword]);

  useEffect(() => {
    if (mode !== 'search') return;
    if (!isCategorySet) return;

    const list = getMaterialSearchMaterial ?? [];
    if (!list.length) {
      setSelectMaterial(null);
      return;
    }

    if (list.length === 1) {
      const v = list[0];
      setSelectMaterial(
        normalizeSelectMaterial({
          materialId: v.materialId,
          category1: v.category1 ?? '',
          category2: v.category2 ?? '',
          category3: v.category3 ?? '',
          productName: v.productName,
          unit: v.unit,
          unitPrice:
            v.typeName === '신규' && v.supplyName === '미지정'
              ? '신규'
              : v.unitPrice,
        }),
      );
      return;
    }

    setSelectMaterial((prev) => {
      if (!prev?.materialId) return null;
      const ok = list.some(
        (m: GetMaterialSearchMaterialForm) =>
          Number(m.materialId) === Number(prev.materialId),
      );
      return ok ? prev : null;
    });
  }, [getMaterialSearchMaterial, mode, isCategorySet]);

  // category1 변경 시 category2, category3 초기화
  const prevCategory1Ref = useRef<string | undefined>();
  const prevKeywordRef = useRef<string>(defaultValue?.keyword ?? '');

  useEffect(() => {
    if (mode !== 'search') return;
    if (isInitializingRef.current) return;
    if (defaultDirectRef.current) return; // ⭐ 추가

    setValue('category2', null);
    setValue('category3', null);
    setSelectMaterial(null);

    if (category1 === DIRECT_1) {
      setMode('direct');
      setDirectDepth(1);
      setValue('category1', null);
    }
  }, [category1]);

  useEffect(() => {
    if (isInitializingRef.current) return;

    if (prevKeywordRef.current !== debouncedKeyword) {
      prevKeywordRef.current = debouncedKeyword;

      const currentValues = getValues(); // ⭐ watch 대신 이거

      reset(
        {
          ...currentValues, // 다른 값 유지
          category1: null,
          category2: null,
          category3: null,
          unit: '',
          unitPrice: 0,
          materialId: null,
          quantity: 0,
        },
        {
          keepDirty: false,
          keepTouched: false,
        },
      );

      setSelectMaterial(null);
    }
  }, [debouncedKeyword, mode, reset]);

  useEffect(() => {
    if (mode !== 'search') return;

    if (prevCategory1Ref.current === category1) return;

    // ⭐ 자동 세팅일 때 초기화 방지
    if (selectMaterial) return;

    if (isInitializingRef.current) return;

    if (defaultDirectRef.current) return;
    prevCategory1Ref.current = category1;

    setValue('category2', null);
    setValue('category3', null);
    if (category1 === null) {
      setSelectMaterial(null);
    }
  }, [category1, mode, selectMaterial, defaultValue]);

  const prevCategory2Ref = useRef<string | undefined>();

  // useEffect(() => {
  //   if (category2 !== DIRECT_2) return;

  //   setMode('direct');

  //   setValue('category2', null);
  //   setValue('category3', null);
  //   setSelectMaterial(null);
  // }, [category2]);

  useEffect(() => {
    if (mode !== 'search') return;
    if (isInitializingRef.current) return;
    if (defaultDirectRef.current) return; // ⭐ 추가

    setValue('category3', null);
    setSelectMaterial(null);

    if (category2 === DIRECT_2) {
      setMode('direct');
      setDirectDepth(2);
      setValue('category2', null);
    }
  }, [category2]);

  useEffect(() => {
    if (category3 !== DIRECT_3) return;

    setMode('direct');
    setDirectDepth(3);

    setValue('category3', null);
    setSelectMaterial(null);
  }, [category3]);

  // direct 모드에서 상위 카테고리가 지워지면 하위 카테고리 초기화
  useEffect(() => {
    if (mode !== 'direct') return;

    if (defaultDirectRef.current) return;

    // category1이 지워지면 category2,3 모두 초기화
    if (!category1) {
      setValue('category2', null);
      setValue('category3', null);
    }

    // category2가 지워지면 category3 초기화
    if (!category2) {
      setValue('category3', null);
    }
  }, [category1, category2, mode, setValue]);

  const handleDirectInput = () => {
    // handleModal({
    //   isOpen: true,
    //   title: '직접 입력 자재 요청',
    //   contents: '해당 기능은 준비중입니다. 빠른 시일내에 오픈 예정입니다.',
    //   type: 'alert',
    //   depth: 3,
    // });
    setMode('direct');
    setDirectDepth(1);
    setSelectMaterial(null);
    return;
  };

  const onSubmit = (data: ItemType) => {
    if (
      (!selectMaterial?.materialId && mode === 'search') ||
      (!selectMaterial?.productName && mode === 'search') ||
      (mode === 'direct' && !data.category1?.trim())
    ) {
      handleModal({
        isOpen: true,
        contents: '품목을 입력해주세요.',
        type: 'alert',
        depth: 3,
      });
      return;
    }

    if (Number(data.quantity) === 0 || !data.quantity) {
      handleModal({
        isOpen: true,
        contents: '1개 이상의 요청 수량을 입력해주세요.',
        type: 'alert',
        depth: 3,
      });
      return;
    }

    if (
      (selectMaterial && !selectMaterial.unit) ||
      (mode === 'direct' && !data.unit)
    ) {
      handleModal({
        isOpen: true,
        contents: '품목의 단위를 입력해주세요.',
        type: 'alert',
        depth: 3,
      });
      return;
    }

    // 기존 로직
    if (!selectMaterial?.materialId && mode === 'search') {
      handleModal({
        isOpen: true,
        contents: '요청 자재를 선택해주세요',
        type: 'alert',
        depth: 3,
      });
      return;
    }

    // if (mode === 'direct' && !data.category1) {
    //   handleModal({
    //     isOpen: true,
    //     title: '❗️카테고리 형식 오류',
    //     contents:
    //       '카테고리 1은 필수값입니다.\n 직접 입력 시 카테고리1을 반드시 입력해주세요.',
    //     type: 'alert',
    //     depth: 3,
    //   });
    //   return;
    // }

    // if (mode === 'direct' && !data.category2 && data.category3) {
    //   handleModal({
    //     isOpen: true,
    //     title: '❗️카테고리 형식 오류',
    //     contents:
    //       '카테고리 1,3 만 입력할 수 없습니다.\n 카테고리 2도 입력해주세요.',
    //     type: 'alert',
    //     depth: 3,
    //   });
    //   return;
    // }

    const categoryList = [data.category1, data.category2, data.category3];

    for (const category of categoryList) {
      if (!category) continue;

      const result = checkBraceStructure(category);

      if (result.hasInvalidBrace) {
        handleModal({
          isOpen: true,
          title: '❗️카테고리 형식 오류',
          contents: `${category}는 잘못된 형식입니다.\n 다시 한 번 확인해주세요.`,
          type: 'alert',
          depth: 3,
        });
        return;
      }

      if (result.hasNestedBrace) {
        handleModal({
          isOpen: true,
          title: '❗️카테고리 형식 오류',
          contents: '중괄호는 한 단계까지만 사용할 수 있습니다.',
          type: 'alert',
          depth: 3,
        });
        return;
      }
    }

    handleModal({
      isOpen: true,
      contents: onChange
        ? '해당 자재를 수정하시겠습니까?'
        : '해당 자재를 요청 목록에 추가하시겠습니까?',
      type: 'select',
      depth: 3,
      callback: () => {
        if (mode === 'direct') {
          const payload = {
            materialId: 'nope',
            productName: '신규품목',
            ...buildDirectInputCategoryPayload(data),
            unit: data.unit ?? '',
            unitPrice: '신규',
            quantity: data.quantity,
            keyword: debouncedKeyword,
            directDepth,
          };

          onChange ? onChange(payload) : onConfirm(payload);
          resetModal(2);
          return;
        }

        const payload = {
          materialId: Number(selectMaterial?.materialId),
          productName: parsingCategoryList(
            String(selectMaterial?.productName ?? ''),
          ),
          category1: selectMaterial?.category1,
          category2: selectMaterial?.category2,
          category3: selectMaterial?.category3,
          unit: String(selectMaterial?.unit),
          unitPrice: resolveExposureFieldText(
            selectMaterial?.unitPrice,
            viewPrice,
          ),
          quantity: data.quantity,
          keyword: debouncedKeyword,
          directDepth: null,
        };

        onChange ? onChange(payload) : onConfirm(payload);
        resetModal(2);
      },
    });
  };

  return (
    <form>
      <section className='modal_body'>
        <p className='rocket_search'>3단계 로켓검색</p>
        <p className='rocket_search no_icon'>
          🙅‍ 바쁘니까 품명, 규격 다 입력하지마세요!
        </p>
        {selectMaterial && (
          <div className='selected_info mb-10px'>
            <p className='bold mb-5px'>
              선택된 자재 : {selectMaterial.productName}
            </p>
            <p>
              카테고리 :{' '}
              {experienceCategoryDisplayLabel(selectMaterial.category1)} /{' '}
              {experienceCategoryDisplayLabel(selectMaterial.category2)} /{' '}
              {experienceCategoryDisplayLabel(selectMaterial.category3)}
            </p>
            {/* <p>단위 : {selectMaterial.unit}</p>
            <p>단가 : {formatComma(selectMaterial.unitPrice)}</p> */}
          </div>
        )}
        <div className='table_wrap'>
          <table className='my_table col_table modal_table'>
            <colgroup>
              <col style={{ width: '100px' }} />
              <col style={{ width: '175px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '' }} />
            </colgroup>
            {mode === 'search' ? (
              <tbody>
                <tr>
                  <th>검색어</th>
                  <td colSpan={3}>
                    <div className='sc_input_wrap'>
                      {mode === 'search' && (
                        <input
                          type='text'
                          autoComplete='off'
                          className='my_input search_input'
                          placeholder='빠르게 한 단어만 입력하세요!'
                          value={searchKeyword}
                          onKeyDown={(e) => {
                            if (e.key === 'Backspace') {
                              hasBackspaceRef.current = true; // 즉시 반영 (동기)
                            }

                            if (e.key === 'Enter') {
                              e.preventDefault();
                            }
                          }}
                          onChange={(e) => {
                            if (e.currentTarget.value === '') {
                              setValue('category1', null);
                              setValue('category2', null);
                              setValue('category3', null);
                            }
                            setSearchKeyword(e.currentTarget.value);
                          }}
                        />
                      )}
                    </div>
                    {mode === 'search' && notFound && (
                      <div className='search_result no_data'>
                        <p>
                          “<span className='t-red'>{searchKeyword}</span>” 에
                          대한 검색 결과가 없습니다.
                        </p>
                        <div className='no_data_examp'>
                          <li>검색어를 한 단어로 줄여보세요.</li>
                          <li>
                            검색어가 두 단어 이상인지 확인해보세요.
                            <br />
                            <div className='example'>
                              ex)
                              <span className='t-red'>
                                잘못된 검색 🙅🏻‍♂️ “SUS304”
                              </span>
                              <br />
                              올바른 검색 🙆🏻‍♂️ “SUS”, “304”
                              <br />
                              <span className='t-primary'>
                                한 단어만 입력해도 충분합니다.
                              </span>
                            </div>
                          </li>
                          <li>직접 입력은 충분히 검색 후, 없을 때만!</li>
                        </div>
                        <ModalBtn
                          btnText='직접 입력해서 요청하기'
                          className='line'
                          onClick={handleDirectInput}
                        />
                      </div>
                    )}
                  </td>
                </tr>
                {debouncedKeyword && categoryList1?.length > 0 && (
                  <tr>
                    <th>카테고리1</th>
                    <td colSpan={3}>
                      <CustomSelectUc
                        options={ctList1 || []}
                        control={control}
                        name='category1'
                        className=''
                        propOptionsHeight={430}
                        initialOpen={Boolean(
                          !selectMaterial &&
                            debouncedKeyword &&
                            categoryList1?.length > 0 &&
                            !category1,
                        )}
                      />
                    </td>
                  </tr>
                )}
                {debouncedKeyword &&
                  categoryList1?.length > 0 &&
                  category1 !== null &&
                  category1 !== undefined && (
                    <tr>
                      <th>카테고리2</th>
                      <td colSpan={3}>
                        <CustomSelectUc
                          options={ctList2 || []}
                          control={control}
                          name='category2'
                          className=''
                          propOptionsHeight={430}
                          initialOpen={Boolean(
                            !selectMaterial &&
                              debouncedKeyword &&
                              category1 &&
                              !category2,
                          )}
                        />
                      </td>
                    </tr>
                  )}
                {debouncedKeyword &&
                  categoryList2?.length > 0 &&
                  category1 !== null &&
                  category1 !== undefined &&
                  category2 !== null &&
                  category2 !== undefined && (
                    <tr>
                      <th>카테고리3</th>
                      <td colSpan={3}>
                        <CustomSelectUc
                          options={ctList3 || []}
                          control={control}
                          name='category3'
                          className=''
                          propOptionsHeight={430}
                          initialOpen={Boolean(
                            !selectMaterial &&
                              debouncedKeyword &&
                              category1 !== null &&
                              category1 !== undefined &&
                              category2 !== null &&
                              category2 !== undefined &&
                              !category3,
                          )}
                        />
                      </td>
                    </tr>
                  )}
                {category3 !== undefined && category3 !== null && (
                  <>
                    {mode === 'search' &&
                      isCategorySet &&
                      getMaterialSearchMaterial &&
                      getMaterialSearchMaterial.length > 1 && (
                        <ExperienceMaterialSearchPickList
                          variant='tableRow'
                          items={getMaterialSearchMaterial}
                          selectedId={
                            selectMaterial?.materialId != null
                              ? Number(selectMaterial.materialId)
                              : null
                          }
                          onPick={(row) =>
                            setSelectMaterial(normalizeSelectMaterial(row))
                          }
                        />
                      )}
                    {mode === 'search' && (
                      <>
                        <tr>
                          <th>단위</th>
                          <td>
                            <input
                              type='text'
                              className='my_input'
                              value={selectMaterial?.unit}
                              disabled={mode === 'search'}
                            />
                          </td>
                          <th>단가</th>
                          <td>
                            <input
                              type='text'
                              className='my_input t-right'
                              value={formatExposureFieldForInput(
                                selectMaterial?.unitPrice,
                                viewPrice,
                              )}
                              disabled={mode === 'search'}
                            />
                          </td>
                        </tr>
                      </>
                    )}
                    <tr>
                      <th>요청수량</th>
                      <td colSpan={3}>
                        <Controller
                          control={control}
                          name='quantity'
                          render={({ field }) => (
                            <input
                              type='text'
                              className='my_input'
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
                      </td>
                    </tr>
                  </>
                )}
              </tbody>
            ) : (
              <tbody>
                <tr>
                  <th>{directDepth === 1 ? '품명' : '검색어'}</th>
                  <td colSpan={3}>
                    <div className='sc_input_wrap'></div>

                    <div className='search_result mt-1px'>
                      {directDepth === 1 ? (
                        <div className='my_textarea_wrap'>
                          <textarea
                            className='my_textarea'
                            placeholder='요청하실 자재의 품목, 규격등을 입력하세요.'
                            style={{ minHeight: '210px' }}
                            {...register('category1')}
                          ></textarea>
                        </div>
                      ) : (
                        <div className='sc_input_wrap mb-5px'>
                          <input
                            type='text'
                            autoComplete='off'
                            className='my_input search_input'
                            placeholder='빠르게 한 단어만 입력하세요!'
                            value={searchKeyword}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                              }
                            }}
                            onChange={(e) => {
                              if (e.currentTarget.value === '') {
                                setValue('category1', null);
                                setValue('category2', null);
                                setValue('category3', null);
                              }
                              setSearchKeyword(e.currentTarget.value);
                            }}
                            disabled
                          />
                        </div>
                      )}

                      <ModalBtn
                        btnText='검색으로 돌아가기'
                        className='line'
                        onClick={() => {
                          setValue('materialId', null);
                          setValue('unit', '');
                          setValue('unitPrice', 0);
                          setValue('quantity', 0);
                          setValue('productName', '');
                          setMode('search');
                          setNotFound(false);
                          setValue('category1', null);
                          setValue('category2', null);
                          setValue('category3', null);
                          // if (directDepth === 1) {
                          //   setValue('category1', null);
                          // }
                          // if (directDepth === 2) {
                          //   setValue('category2', null);
                          // }
                          // if (directDepth === 3) {
                          //   setValue('category3', null);
                          // }
                          setSelectMaterial(null);
                        }}
                      />
                    </div>
                  </td>
                </tr>

                {directDepth && directDepth > 1 && mode === 'direct' && (
                  <>
                    <tr>
                      <th>카테고리1</th>
                      <td colSpan={3}>
                        {directDepth === 1 ? (
                          <input
                            type='text'
                            className='my_input'
                            {...register('category1')}
                          />
                        ) : (
                          <CustomSelectUc
                            options={ctList1 || []}
                            control={control}
                            name='category1'
                          />
                        )}
                      </td>
                    </tr>
                    <tr>
                      <th>카테고리2</th>
                      <td colSpan={3}>
                        {directDepth && directDepth <= 2 ? (
                          <input
                            className='my_input'
                            {...register('category2')}
                          />
                        ) : (
                          <CustomSelectUc
                            options={ctList2 || []}
                            control={control}
                            name='category2'
                          />
                        )}
                      </td>
                    </tr>
                    <tr>
                      <th>카테고리3</th>
                      <td colSpan={3}>
                        {directDepth && directDepth <= 3 ? (
                          <input
                            type='text'
                            className='my_input'
                            {...register('category3')}
                          />
                        ) : (
                          <CustomSelectUc
                            options={ctList3 || []}
                            control={control}
                            name='category3'
                          />
                        )}
                      </td>
                    </tr>
                  </>
                )}
                <tr>
                  <th>단위</th>
                  <td>
                    <input
                      type='text'
                      className='my_input'
                      {...register('unit')}
                    />
                  </td>
                  <th>단가</th>
                  <td>
                    <input
                      type='text'
                      className='my_input t-right'
                      value={'신규'}
                      disabled
                    />
                  </td>
                </tr>

                <tr>
                  <th>요청수량</th>
                  <td colSpan={3}>
                    <Controller
                      control={control}
                      name='quantity'
                      render={({ field }) => (
                        <input
                          type='text'
                          className='my_input'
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
                  </td>
                </tr>
              </tbody>
            )}
          </table>
        </div>
        <p
          className='ft-16px'
          style={{
            color: '#888',
            fontWeight: 400,
            marginTop: '12px',
            lineHeight: 1.5,
          }}
        >
          체험하기의 로켓검색에서는{' '}
          <strong className='bold'>&quot;파이프&quot;</strong> 와{' '}
          <strong className='bold'>&quot;사과&quot;</strong> 품목 데이터를
          제공합니다.
          <br />
          관련 품목이나 규격의 짧은 단어로 로켓검색을 직접 경험해보세요!
        </p>
      </section>

      <footer className='modal_footer'>
        <div className='flex_end'>
          {((mode === 'search' &&
            category1 !== undefined &&
            category2 !== undefined &&
            category3 !== undefined) ||
            mode === 'direct') && (
            <TotalBtn
              btnText='담기'
              className='color1 h-42px'
              onClick={handleSubmit(onSubmit)}
              disabled={!watch('quantity')}
            />
          )}
        </div>
      </footer>
    </form>
  );
};

export default MaterialRequestDetailModal;
