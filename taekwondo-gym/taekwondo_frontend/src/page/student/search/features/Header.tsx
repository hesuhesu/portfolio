import { useFormContext } from 'react-hook-form';
import { usePostV1PromSystemList } from '../../../../hooks/stamp_advancement_management/usePostV1PromSystemList';
import { gymInfo, jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Select from 'react-select';
import { Controller } from 'react-hook-form';

interface Filter {
  gym_user_dan: string;
  gym_user_geub: string;
  gym_user_srvc_stts: string;
  keyword: string;
}

const Header = ({
  onSubmit,
  onReset,
}: {
  onSubmit: (data: Filter) => void;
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

  const { register, reset, handleSubmit, watch, setValue, control } = useFormContext<Filter>();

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
    reset(); // form 필드 초기화
    onReset(); // 데이터 초기화
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="training_list_header">
        <div className="t_list_heading flex align-items-end justify-content-between">
          <h2 className="color_black2 fs22 fw-700 line_height font_pretendard mb-0">
            {t('studentSearch')}
          </h2>
        </div>

        <div className="initial_stamp_header row flex align-items-end">
          <div className="col-12 col-md-3">
            <div className="row">
              <div className="col-12 col-md-6 ps-0">
                <div className="form_row">
                  <div className="is_heading_title flex align-items-center">
                    <strong className="color_black2 fs16 fw-700 line_height"> {t('level')} </strong>
                    <img alt="" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/dot.svg`} />
                    <strong> {t('geubSearch')} </strong>
                  </div>
                  <div className="inputWithIcon initial_header_icon">
                    {/* <input
                                        type="text"
                                        placeholder="품 / 단 선택"
                                        className="inputField form-control"
                                        {...register('gym_user_dan')}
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
                            value: item.toString(), // 문자열 변환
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
                </div>
              </div>
              <div className="col-12 col-md-6 ps-0 pe-0">
                <div className="form_row">
                  <label
                    className="form-label d-none d-md-block mb7"
                    style={{ visibility: 'hidden' }}
                  >
                    {t('input')}
                  </label>
                  <div className="inputWithIcon initial_header_icon">
                    {/* <input
                                        type="text"
                                        placeholder="급 선택"
                                        className="inputField form-control"
                                        {...register('gym_user_geub')}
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
            </div>
          </div>
          <div className="col-12 col-md-2 pl30 pe-0">
            <div className="form_row">
              <label className="form-label form_lable"> {t('searchByStatus')} </label>
              {/* <select className="form-select formSelectField" {...register('gym_user_srvc_stts')}>
                            <option value=""> {t('select')} </option>
                            <option value="A"> {t('student')} </option>
                            <option value="C"> {t('inactiveStudent')} </option>
                        </select> */}
              <Controller
                name="gym_user_srvc_stts"
                control={control}
                defaultValue=""
                render={({ field }) => {
                  const options = [
                    { value: '', label: t('select') },
                    { value: 'A', label: t('student') },
                    // { value: 'B', label: '추천생' },  // 주석 처리된 옵션은 제외했습니다.
                    { value: 'C', label: t('inactiveStudent') },
                    // { value: 'E', label: '이관생' }, // 주석 처리된 옵션은 제외했습니다.
                  ];

                  return (
                    <Select
                      {...field}
                      options={options}
                      classNamePrefix="my_custom_select"
                      //   className="form-select formSelectField"
                      isClearable={false}
                      isSearchable={false}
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
                      placeholder={null}
                      value={options.find((option) => option.value === field.value) || null}
                      onChange={(val) => field.onChange(val ? val.value : '')}
                    />
                  );
                }}
              />
            </div>
          </div>
          <div className="col-12 col-md-3 pl30 pe-0">
            <div className="form_row">
              <label className="form-label form_lable"> {t('searchByNameEmail')} </label>
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                className="form-control inputField"
                {...register('keyword')}
              />
            </div>
          </div>
          <div className="col-12 col-md-4 pl30 pe-0">
            <div className="form_row">
              <div className="flex align-items-center">
                <button className="all_btn mr10" type="button" onClick={handleReset}>
                  {' '}
                  {t('resetSearch')}{' '}
                </button>
                <button className="all_btn dark_blue_btn width_95"> {t('searchButt')} </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Header;
