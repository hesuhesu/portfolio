import { useAtomValue } from 'jotai';
import { useFormContext, Controller } from 'react-hook-form';
import { gymInfo, jwtInfo } from '../../../../common/state';
import { usePostV1PromSystemList } from '../../../../hooks/stamp_advancement_management/usePostV1PromSystemList';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Select from 'react-select';

interface FilterForm {
  gym_user_dan: string;
  gym_user_geub: string;
  keyword: string;
}

const Filter = ({
  onSubmit,
  onReset,
}: {
  onSubmit: (data: FilterForm) => void;
  onReset: () => void;
}) => {
  const { t } = useTranslation();

  const jwt = useAtomValue(jwtInfo);
  const gym = useAtomValue(gymInfo);
  const { data: postV1PromSystemList } = usePostV1PromSystemList({
    gym_id: gym?.gymId ?? null,
    g_master_id: jwt?.sub ?? null,
    search_dan_yn: 'N',
    search_poom_yn: 'N',
    search_geub_yn: 'N',
  });

  const [danPoomOptions, setDanPoomOptions] = useState<string[]>([]);
  const [geubMap, setGeubMap] = useState<Record<string, string[]>>({});

  const { register, setValue, reset, handleSubmit, watch, control } = useFormContext<FilterForm>();

  const selectedDanPoom = watch('gym_user_dan');

  useEffect(() => {
    // gym_user_dan이 변경될 때마다 gym_user_geub 초기화
    setValue('gym_user_geub', '');
  }, [selectedDanPoom, setValue]);

  useEffect(() => {
    const tmpList = postV1PromSystemList?.bdg_tmp_list ?? [];

    const tempMap: Record<string, Set<string>> = {};
    const options = new Set<string>();

    const noDanPoomSet = new Set<string>();

    tmpList.forEach((item: any) => {
      const { DAN, POOM, GEUB } = item;

      if (DAN > 0) {
        const key = `${DAN}${t('dan')}`;
        options.add(key);
        if (!tempMap[key]) tempMap[key] = new Set();
        tempMap[key].add(`${GEUB}`);
      }

      if (POOM > 0) {
        const key = `${POOM}${t('poom')}`;
        options.add(key);
        if (!tempMap[key]) tempMap[key] = new Set();
        tempMap[key].add(`${GEUB}`);
      }

      // ✅ 품/단이 모두 0인 경우
      if (DAN === 0 && POOM === 0) {
        noDanPoomSet.add(`${GEUB}`);
      }
    });

    const optionList = [...Array.from(options)].sort((a, b) => {
      const isPoomA = a.includes(t('poom'));
      const isPoomB = b.includes(t('poom'));

      if (isPoomA && !isPoomB) return -1;
      if (!isPoomA && isPoomB) return 1;

      const numA = Number(a.replace(/[^0-9]/g, ''));
      const numB = Number(b.replace(/[^0-9]/g, ''));
      return numA - numB;
    });

    const finalMap: Record<string, string[]> = {};
    Object.entries(tempMap).forEach(([key, val]) => {
      finalMap[key] = Array.from(val).sort((a, b) => Number(a) - Number(b));
    });

    // ✅ 품/단이 없는 항목도 저장
    finalMap['noDanPoom'] = Array.from(noDanPoomSet).sort((a, b) => Number(a) - Number(b));

    setDanPoomOptions(optionList);
    setGeubMap(finalMap);
  }, [postV1PromSystemList, t]);

  const geubOptions = useMemo(() => {
    if (selectedDanPoom && selectedDanPoom !== t('notApplicable')) {
      return geubMap[selectedDanPoom] || [];
    }

    // ✅ 품/단이 없는 항목만 반환
    return geubMap['noDanPoom'] || [];
  }, [selectedDanPoom, geubMap, t]);

  const handleReset = () => {
    reset();
    onReset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_section light">
        <div className="frm_row">
          <label className="form-label">{t('level')}</label>
          <div className="d-flex gap-10px">
            <div className="inputWithIcon initial_header_icon">
              {/* <select
                                className="inputField form-control"
                                {...register('gym_user_dan')}
                                style={{ width: '180px' }}
                            >
                                <option value="">{t('notApplicable')}</option>
                                {danPoomOptions.map((item) => (
                                    <option key={item} value={item}>{item}</option>
                                ))}
                            </select> */}
              <Controller
                name="gym_user_dan"
                control={control}
                defaultValue=""
                render={({ field }) => {
                  const options = [
                    { value: '', label: t('notApplicable') },
                    ...danPoomOptions.map((item) => ({
                      value: item.toString(), // 문자열 변환
                      label: item.toString(),
                    })),
                  ];

                  return (
                    <Select
                      {...field}
                      options={options}
                      classNamePrefix="my_custom_select my_filter"
                      //   className="inputField form-control"
                      styles={{ container: (base) => ({ ...base, width: '180px' }) }} // width 적용
                      isClearable={false}
                      isSearchable={false}
                      components={{
                        DropdownIndicator: () => null,
                        IndicatorSeparator: () => null,
                      }}
                      placeholder={null}
                      value={options.find((option) => option.value === field.value) || null}
                      onChange={(val) => field.onChange(val ? val.value : '')}
                    />
                  );
                }}
              />
              {/* <input placeholder="품 / 단 선택" className="form-control ps-0 border-start-0 w-166px" {...register('gym_user_dan')} /> */}
            </div>
            <div className="inputWithIcon initial_header_icon">
              {/* <select
                className="inputField form-control"
                {...register('gym_user_geub')}
                style={{ width: '180px' }}
              >
                <option value="">{t('select')}</option>
                {geubOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                    {t('geub')}
                  </option>
                ))}
              </select> */}
              <Controller
                name="gym_user_geub"
                control={control}
                defaultValue=""
                render={({ field }) => {
                  const options = [
                    { value: '', label: t('select') },
                    ...geubOptions.map((item) => ({
                      value: item.toString(), // 문자열 변환
                      label: `${item}${t('geub')}`,
                    })),
                  ];

                  return (
                    <Select
                      {...field}
                      options={options}
                      classNamePrefix="my_custom_select my_filter"
                      //   className="inputField form-control"
                      styles={{ container: (base) => ({ ...base, width: '180px' }) }} // width 적용
                      isClearable={false}
                      isSearchable={false}
                      components={{
                        DropdownIndicator: () => null,
                        IndicatorSeparator: () => null,
                      }}
                      placeholder={null}
                      value={options.find((option) => option.value === field.value) || null}
                      onChange={(val) => field.onChange(val ? val.value : '')}
                    />
                  );
                }}
              />
              {/* <input placeholder="급 선택" className="form-control ps-0 border-start-0 w-166px" {...register('gym_user_geub')} /> */}
            </div>
          </div>
        </div>
        <div className="frm_row">
          <label className="form-label">{t('name')}</label>
          <input
            placeholder={t('enterRecipientName')}
            className="form-control w-228px"
            {...register('keyword')}
          />
        </div>
        <div className="frm_row">
          <label className="form-label">&nbsp;</label>
          <div className="d-flex gap-10px">
            <button className="btn btn-light w-110px h-46px" type="button" onClick={handleReset}>
              {t('resetSearch')}
            </button>
            <button className="btn btn-dark w-95px h-46px">{t('searchButt')}</button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Filter;
