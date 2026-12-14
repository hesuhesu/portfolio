import { useFormContext } from "react-hook-form";
import { usePostV1PromSystemList } from "../../../../hooks/stamp_advancement_management/usePostV1PromSystemList";
import { gymInfo, jwtInfo } from "../../../../common/state";
import { useAtomValue } from "jotai";
import { useEffect, useMemo, useState } from "react";

interface Filter {
    gym_user_dan: string;
    gym_user_geub: string;
    gym_user_srvc_stts: string;
    keyword: string;
}

const Header = ({ onSubmit }: { onSubmit: (data: Filter) => void }) => {
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const { data: postV1PromSystemList } = usePostV1PromSystemList({
        gym_id: gym?.gymId ?? null,
        g_master_id: jwt?.sub ?? null,
        search_dan_yn: "N",
        search_poom_yn: "N",
        search_geub_yn: "N"
    });

    const [danPoomOptions, setDanPoomOptions] = useState<string[]>([]);
    const [geubMap, setGeubMap] = useState<Record<string, string[]>>({});

    const { register, reset, handleSubmit, watch } =
        useFormContext<Filter>();

    const selectedDanPoom = watch('gym_user_dan');

    useEffect(() => {
        const tmpList = postV1PromSystemList?.bdg_tmp_list ?? [];

        const tempMap: Record<string, Set<string>> = {};
        const options = new Set<string>();

        tmpList.forEach((item: any) => {
            const { DAN, POOM, GEUB } = item;

            if (DAN > 0) {
                const key = `${DAN}단`;
                options.add(key);
                if (!tempMap[key]) tempMap[key] = new Set();
                tempMap[key].add(`${GEUB}`);
            }

            if (POOM > 0) {
                const key = `${POOM}품`;
                options.add(key);
                if (!tempMap[key]) tempMap[key] = new Set();
                tempMap[key].add(`${GEUB}`);
            }
        });

        const optionList = [...Array.from(options).sort((a, b) => {
            const getNum = (s: string) => Number(s.replace(/[^0-9]/g, ''));
            return getNum(a) - getNum(b);
        })];

        const finalMap: Record<string, string[]> = {};
        Object.entries(tempMap).forEach(([key, val]) => {
            finalMap[key] = Array.from(val).sort((a, b) => Number(a) - Number(b));
        });

        setDanPoomOptions(optionList);
        setGeubMap(finalMap);
    }, [postV1PromSystemList]);

    const geubOptions = useMemo(() => {
        if (selectedDanPoom && selectedDanPoom !== '해당 없음') {
            return geubMap[selectedDanPoom] || [];
        }
        return Array.from({ length: 9 }, (_, i) => String(i + 1));
    }, [selectedDanPoom, geubMap]);

    const handleReset = () => reset();

    return <form onSubmit={handleSubmit(onSubmit)}>
        <div className='training_list_header'>
            <div className='t_list_heading flex align-items-end justify-content-between'>
                <h2 className='color_black2 fs22 fw-700 line_height font_pretendard mb-0'>수련생 조회</h2>
            </div>

            <div className="initial_stamp_header row flex align-items-end">
                <div className="col-12 col-md-3">
                    <div className='row'>
                        <div className="col-12 col-md-6 ps-0">
                            <div className="form_row">
                                <div className="is_heading_title flex align-items-center">
                                    <strong className='color_black2 fs16 fw-700 line_height'>품계</strong>
                                    <img
                                        alt=""
                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/dot.svg`}
                                    />
                                    <strong>급 검색</strong>
                                </div>
                                <div className="inputWithIcon initial_header_icon">
                                    {/* <input
                                        type="text"
                                        placeholder="품 / 단 선택"
                                        className="inputField form-control"
                                        {...register('gym_user_dan')}
                                    /> */}
                                    <select className="inputField form-control" {...register('gym_user_dan')}>
                                        <option value="">해당 없음</option>
                                        {danPoomOptions.map((item) => (
                                            <option key={item} value={item}>{item}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 ps-0 pe-0">
                            <div className="form_row">
                                <label className="form-label d-none d-md-block mb7" style={{ visibility: "hidden" }}>
                                    입력
                                </label>
                                <div className="inputWithIcon initial_header_icon">
                                    {/* <input
                                        type="text"
                                        placeholder="급 선택"
                                        className="inputField form-control"
                                        {...register('gym_user_geub')}
                                    /> */}
                                    <select className="inputField form-control" {...register('gym_user_geub')}>
                                        <option value="">선택</option>
                                        {geubOptions.map((item) => (
                                            <option key={item} value={item}>{item}급</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-2 pl30 pe-0">
                    <div className="form_row">
                        <label className="form-label form_lable">상태로 검색</label>
                        <select className="form-select formSelectField" {...register('gym_user_srvc_stts')}>
                            <option value="">선택</option>
                            <option value="A">수련생</option>
                            <option value="B">추천생</option>
                            <option value="C">휴관생</option>
                            <option value="E">이관생</option>
                        </select>
                    </div>
                </div>
                <div className="col-12 col-md-3 pl30 pe-0">
                    <div className="form_row">
                        <label className="form-label form_lable">이름/이메일 검색</label>
                        <input
                            type="text"
                            placeholder="이름 혹은 이메일 입력"
                            className="form-control inputField"
                            {...register('keyword')}
                        />
                    </div>
                </div>
                <div className="col-12 col-md-4 pl30 pe-0">
                    <div className="form_row">
                        <div className="flex align-items-center">
                            <button className='all_btn mr10' type="button" onClick={handleReset}>검색 초기화</button>
                            <button className="all_btn dark_blue_btn width_95">검색 하기</button>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    </form>
}

export default Header;