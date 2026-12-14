import { useEffect, useMemo, useState } from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import { gymInfo, jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { usePostV1PromSystemList } from '../../../../hooks/stamp_advancement_management/usePostV1PromSystemList';
import { useTranslation } from 'react-i18next';
import Select from 'react-select';

interface FilterForm {
  gym_user_dan: string;
  gym_user_geub: string;
  result_gbn: string;
  search_result_ymd_start: string;
  search_result_ymd_end: string;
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
  const { register, reset, handleSubmit, watch, setValue, control } = useFormContext<FilterForm>();

  const startDate = watch('search_result_ymd_start');
  const endDate = watch('search_result_ymd_end');

  const [danPoomOptions, setDanPoomOptions] = useState<string[]>([]);
  const [geubMap, setGeubMap] = useState<Record<string, string[]>>({});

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
      {/* <div className="initial_stamp_header"> */}
      <div className="filter_section light">
        <div className="list_screen_filter">
          <div className="list_screen_filter_li">
            <div className="filter_screen_inner">
              <div className="frm_row">
                <label className="form-label"> {t('level')} </label>
                <div className="d-flex gap8">
                  <div className="inputWithIcon initial_header_icon w-166px">
                    {/* <input
                                        type="text"
                                        placeholder="품 / 단 선택"
                                        className="inputField form-control"
                                    /> */}
                    {/* <select className="inputField form-control" {...register('gym_user_dan')}>
                      <option value=""> {t('notApplicable')} </option>
                      {danPoomOptions.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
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
                            value: item.toString(), // 문자열로 변환 (필요 시)
                            label: item.toString(),
                          })),
                        ];
                        return (
                          <Select
                            {...field}
                            options={options}
                            classNamePrefix="my_custom_select my_filter"
                            // className="inputField form-control"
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
                  </div>
                  <div className="inputWithIcon initial_header_icon width_156">
                    {/* <input
                                        type="text"
                                        placeholder="급 선택"
                                        className="inputField form-control"
                                    /> */}
                    {/* <select className="inputField form-control" {...register('gym_user_geub')}>
                      <option value=""> {t('select')} </option>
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
                            // className="inputField form-control"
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
                  </div>
                </div>
              </div>
              <div className="frm_row">
                <label className="form-label"> {t('examDate')} </label>
                <div className="d-flex">
                  <div className="inputWithIcon pr26 dash_between_inputs width_182">
                    <input
                      type="date"
                      placeholder={t('selectDate')}
                      className="inputField form-control"
                      {...register('search_result_ymd_start')}
                      max={endDate || undefined} // 종료일이 있으면 시작일의 max 제한
                    />
                  </div>
                  <div className="inputWithIcon width_156">
                    <input
                      type="date"
                      placeholder={t('selectDate')}
                      className="inputField form-control"
                      {...register('search_result_ymd_end')}
                      min={startDate || undefined} // 시작일이 있으면 종료일의 min 제한
                    />
                  </div>
                </div>
              </div>
              <div className="frm_row">
                <label className="form-label"> {t('passStatus')} </label>
                {/* <select className="form-select formSelectField width_124" {...register('result_gbn')}>
                                <option value=""> {t('select')} </option>
                                <option value="Y"> {t('pass')} </option>
                                <option value="N"> {t('fail')} </option>
                                <option value="A"> {t('undecided')} </option>
                            </select> */}
                <Controller
                  name="result_gbn"
                  control={control}
                  defaultValue=""
                  render={({ field }) => {
                    const options = [
                      { value: '', label: t('select') },
                      { value: 'Y', label: t('pass') },
                      { value: 'N', label: t('fail') },
                      { value: 'A', label: t('undecided') },
                    ];
                    return (
                      <Select
                        {...field}
                        options={options}
                        // classNamePrefix="formSelectField"
                        className=" width_124"
                        classNamePrefix="my_custom_select"
                        placeholder={null}
                        value={options.find((option) => option.value === field.value) || null}
                        onChange={(val) => field.onChange(val ? val.value : '')}
                        isClearable={false}
                        isSearchable={false} // 검색 기능 비활성화
                        components={{
                          DropdownIndicator: ({ selectProps }) => (
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              style={{ width: '16px', marginRight: '14px' }}
                            >
                              <path
                                d="M14.5 6.53711L9 12.0371L3.5 6.53711"
                                stroke={selectProps.menuIsOpen ? '#2b73fb' : '#666666'}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          ),
                          IndicatorSeparator: () => null,
                        }}
                      />
                    );
                  }}
                />
              </div>
              <div className="frm_row">
                <label className="form-label"> {t('name')} </label>
                <input
                  type="text"
                  placeholder={t('enterRecipientName')}
                  className="inputField form-control width_228"
                  {...register('keyword')}
                />
              </div>
              <div className="frm_row">
                <label className="form-label">&nbsp;</label>
                <div className="d-flex gap-10px">
                  <button
                    className="btn btn-light w-110px h-46px"
                    type="button"
                    onClick={handleReset}
                  >
                    {' '}
                    {t('resetSearch')}{' '}
                  </button>
                  <button className="btn btn-dark w-95px h-46px"> {t('searchButt')} </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Filter;
