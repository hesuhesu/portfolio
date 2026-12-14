import { useEffect, useMemo, useState } from "react";
import Filter from "./features/Filter";
import Grid from "./features/Grid";
import List from "./features/List";
import { usePostV1PromTargetStudentList } from "../../../hooks/stamp_advancement_management/usePostV1PromTargetStudentList";
import { defaultPostV1PromTargetStudentListApiForm, PostV1PromTargetStudentListForm, PostV1PromTargetStudentListFormItem } from '../../../interface/stamp_advancement_management';
import { gymInfo, jwtInfo } from "../../../common/state";
import { useAtomValue } from "jotai";
import { FormProvider, useForm } from "react-hook-form";
import useGoToNavigation from "../../../common/hooks/useGoToNavigation";
import { useStudentPhotos } from "../../../hooks/student_management/useStudentPhotos";

interface FilterForm {
    gym_user_dan: string;
    gym_user_geub: string;
    keyword: string;
}

const AdvancementTargetList = () => {
    const { goToNavigation } = useGoToNavigation();
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const [gridList, setGridList] = useState<boolean>(true); // grid, list 여부
    const [selectedIds, setSelectedIds] = useState<PostV1PromTargetStudentListFormItem[]>([]);
    const form = useForm<FilterForm>({ defaultValues: { gym_user_dan: '', gym_user_geub: '', keyword: '' } });
    const { data: postV1PromTargetStudentList } = usePostV1PromTargetStudentList({
        ...defaultPostV1PromTargetStudentListApiForm,
        gym_id: gym?.gymId ?? null,
        g_master_id: jwt?.sub ?? null
    });
    const [copyData, setCopyData] = useState<PostV1PromTargetStudentListForm | null>(null);

    const rawPhotoQueries = useStudentPhotos(postV1PromTargetStudentList);
    // Attach studentId to each photo query result if possible
    const photoQueries = useMemo(() => {
        if (!postV1PromTargetStudentList?.info) return [];
        return rawPhotoQueries.map((query, idx) => ({
            ...query,
            studentId: postV1PromTargetStudentList.info[idx]?.GYM_USER_ID ?? '',
        }));
    }, [rawPhotoQueries, postV1PromTargetStudentList]);

    useEffect(() => {
        if (!postV1PromTargetStudentList) return;
        setCopyData(postV1PromTargetStudentList);
    }, [postV1PromTargetStudentList])

    const onSubmit = (data: FilterForm) => {
        if (!postV1PromTargetStudentList) return;

        const { gym_user_dan, gym_user_geub, keyword } = data;

        const filtered = postV1PromTargetStudentList.info?.filter((student: PostV1PromTargetStudentListFormItem) => {
            // 모두 공란이면 keyword만 필터링
            if (!gym_user_dan && !gym_user_geub) {
                return keyword
                    ? student.GYM_USER_NAME?.includes(keyword) || student.GYM_USER_EML?.includes(keyword)
                    : true;
            }

            // 품/단 필터 조건
            let matchesDan = true;
            if (gym_user_dan) {
                if (gym_user_dan.includes('단')) {
                    matchesDan = String(student.GYM_USER_DAN) === gym_user_dan.replace('단', '');
                } else if (gym_user_dan.includes('품')) {
                    matchesDan = String(student.GYM_USER_POOM) === gym_user_dan.replace('품', '');
                }
            }

            // 급 필터 조건
            const matchesGeub = gym_user_geub
                ? String(student.GYM_USER_GEUB) === gym_user_geub
                : true;

            // 키워드 조건
            const matchesKeyword = keyword
                ? student.GYM_USER_NAME?.includes(keyword) || student.GYM_USER_EML?.includes(keyword)
                : true;

            return matchesDan && matchesGeub && matchesKeyword;
        });

        setCopyData({
            ...copyData,
            info: filtered ?? [],
        });
    };

    const handleStudentManagement = () => goToNavigation('student/search', {}, false);

    return (
        <FormProvider {...form}>
            <div className="body-box" >
                <div className="content_wrapper_middle left x1100px">
                    <h2 className="filter_heading">승급 대상자 목록</h2>
                    <Filter onSubmit={onSubmit} />

                    {(copyData?.info?.length ?? 0) > 0 ? <>
                        <div className="list_top">
                            <div className="d-flex gap-10px">
                                <div role="group" className="btn-group list_type">
                                    <button type="button" className={`btn btn-light ${gridList == true ? 'active' : ''} type_grid`} onClick={() => { setGridList(true); setSelectedIds([]) }}></button>
                                    <button type="button" className={`btn btn-light ${gridList == false ? 'active' : ''} type_list`} onClick={() => { setGridList(false); setSelectedIds([]) }}></button>
                                </div>
                                {/* <select className="form-select w-118px h-38px">
                                    <option disabled selected>정렬 선택</option>
                                </select> */}
                            </div>
                            <div className="d-flex gap-10px">
                                <button type="button" className="btn btn-light w-127px h-46px">심사 항목 관리</button>
                                <button type="button" className="btn btn-primary w-127px h-46px">심사 시작 하기</button>
                            </div>
                        </div>

                        {/* grid / list 형태 * */}
                        {gridList ? <Grid copyData={copyData} photoQueries={photoQueries} /> : <List copyData={copyData} photoQueries={photoQueries} />}
                    </> : <div className="no_cand">
                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/images/icon_action_taekwndo.png`} alt="" />
                        <h4>승급 대상 수련생이 없습니다.</h4>
                        <button className="btn btn-primary w-168px h-46px m-auto" onClick={handleStudentManagement}>수련생 관리하러 가기</button>
                    </div>}
                </div>
            </div>
        </FormProvider>
    )
}

export default AdvancementTargetList;