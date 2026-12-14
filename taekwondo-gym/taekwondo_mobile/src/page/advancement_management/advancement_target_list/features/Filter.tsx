import { useAtomValue } from "jotai";
import { useFormContext } from "react-hook-form";
import { gymInfo, jwtInfo } from "../../../../common/state";
import { usePostV1PromSystemList } from "../../../../hooks/stamp_advancement_management/usePostV1PromSystemList";
import { useEffect, useMemo, useState } from "react";

interface FilterForm {
    gym_user_dan: string;
    gym_user_geub: string;
    keyword: string;
}

const Filter = ({ onSubmit }: { onSubmit: (data: FilterForm) => void }) => {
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
        useFormContext<FilterForm>();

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

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="filter_section light">
                <div className="frm_row">
                    <label className="form-label">품계</label>
                    <div className="d-flex gap-10px">
                        <div className="inputWithIcon initial_header_icon">
                            <select className="inputField form-control" {...register('gym_user_dan')} style={{ width: '180px' }}>
                                <option value="">해당 없음</option>
                                {danPoomOptions.map((item) => (
                                    <option key={item} value={item}>{item}</option>
                                ))}
                            </select>
                            {/* <input placeholder="품 / 단 선택" className="form-control ps-0 border-start-0 w-166px" {...register('gym_user_dan')} /> */}
                        </div>
                        <div className="inputWithIcon initial_header_icon">
                            <select className="inputField form-control" {...register('gym_user_geub')} style={{ width: '180px' }}>
                                <option value="">선택</option>
                                {geubOptions.map((item) => (
                                    <option key={item} value={item}>{item}급</option>
                                ))}
                            </select>
                            {/* <input placeholder="급 선택" className="form-control ps-0 border-start-0 w-166px" {...register('gym_user_geub')} /> */}
                        </div>
                    </div>
                </div>
                <div className="frm_row">
                    <label className="form-label">이름</label>
                    <input placeholder="대상자 이름 입력" className="form-control w-228px" {...register('keyword')} />
                </div>
                <div className="frm_row">
                    <label className="form-label">&nbsp;</label>
                    <div className="d-flex gap-10px">
                        <button className="btn btn-light w-110px h-46px" type="button" onClick={handleReset}>검색 초기화</button>
                        <button className="btn btn-dark w-95px h-46px">검색 하기</button>
                    </div>
                </div>
            </div>
        </form>
    );
}

export default Filter;