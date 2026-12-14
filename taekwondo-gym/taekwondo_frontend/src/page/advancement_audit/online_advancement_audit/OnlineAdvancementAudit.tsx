import { useEffect, useMemo, useState } from "react";
import Filter from "./features/Filter";
import Grid from "./features/Grid";
import List from "./features/List";
import { usePostV1PromTargetStudentList } from "../../../hooks/stamp_advancement_management/usePostV1PromTargetStudentList";
import { defaultPostV1PromTargetStudentListApiForm, PostV1PromTargetStudentListForm, PostV1PromTargetStudentListFormItem } from '../../../interface/stamp_advancement_management';
import { gymInfo, jwtInfo, showToastAtom } from "../../../common/state";
import { useAtomValue, useSetAtom } from "jotai";
import { FormProvider, useForm } from "react-hook-form";
import useGoToNavigation from "../../../common/hooks/useGoToNavigation";
import { useStudentPhotos } from "../../../hooks/student_management/useStudentPhotos";
import { useModal } from "../../../common/hooks/useModal";
import StudentTestModal from "./mod/StudentTestModal";
import { useTranslation } from 'react-i18next';

interface FilterForm {
    gym_user_dan: string;
    gym_user_geub: string;
    keyword: string;
}

const OnlineAdvancementAudit = () => {
    
    const { t } = useTranslation();

    const { goToNavigation } = useGoToNavigation();
    const { handleModal } = useModal();
    const showToast = useSetAtom(showToastAtom);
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
            const matchesKeyword = keyword
                ? student.GYM_USER_NAME?.includes(keyword) || student.GYM_USER_EML?.includes(keyword)
                : true;

            // 1. 단/급이 모두 빈 문자열이면 전체 조회 (단, keyword만 필터링)
            if (!gym_user_dan && !gym_user_geub) return matchesKeyword;

            // 2. 단이 빈 문자열이면 단/품 가진 수련생은 제외
            let matchesDan = true;
            if (!gym_user_dan) {
                const hasDanOrPoom = !!student.GYM_USER_DAN || !!student.GYM_USER_POOM;
                matchesDan = !hasDanOrPoom;
            } else {
                // 단 필터 적용
                if (gym_user_dan.includes(t('dan'))) {
                    matchesDan = String(student.GYM_USER_DAN) === gym_user_dan.replace(t('dan'), '');
                } else if (gym_user_dan.includes(t('poom'))) {
                    matchesDan = String(student.GYM_USER_POOM) === gym_user_dan.replace(t('poom'), '');
                } else {
                    matchesDan = false; // 잘못된 포맷 방지
                }
            }

            // 3. 급 필터
            const matchesGeub = gym_user_geub
                ? String(student.GYM_USER_GEUB) === gym_user_geub
                : true;

            return matchesDan && matchesGeub && matchesKeyword;
        });

        setCopyData({
            ...copyData,
            info: filtered ?? [],
        });
    };

    const handleAuditListManagement = () => {
        // const newUrl = `${import.meta.env.VITE_URL_PATH}/advancement_management/audit/standard/management`;
        // window.open(newUrl, '_blank');
        goToNavigation('advancement_management/audit/standard/management', {}, false);
    }

    const handleAuditStart = () => {
        if (selectedIds?.length === 0) {
            showToast({
                string: t('selectPromotionCandidate'),
                type: 1
            })
            return;
        }

        // ITEM_LIST가 null인 대상자 이름 찾기
        const noItemListNames = selectedIds
            .filter((item) => item.ITEM_LIST === null)
            .map((item) => item.GYM_USER_NAME);

        if (noItemListNames.length > 0) {
            showToast({
                string: `${t('candidateWithoutCriteria')} : ${noItemListNames}`,
                type: 1
            })
            return; // ❗ ITEM_LIST가 없는 대상자가 있다면 중단
        }

        // 모든 대상자가 ITEM_LIST를 갖고 있을 때만 모달 실행
        handleModal({
            isOpen: true,
            noHeader: true,
            className: 'modal_alert',
            contents: <StudentTestModal selectedIds={selectedIds} />,
            type: '',
        });
    }

    const handleStudentManagement = () => goToNavigation('student/search', {}, false);

    return (
        <FormProvider {...form}>
            <div className="body-box" >
                <div className="content_wrapper_middle left x1100px">
                    <h2 className="filter_heading"> {t('promotionCandidates')} </h2>
                    <Filter
                        onSubmit={onSubmit}
                        onReset={() => {
                            if (postV1PromTargetStudentList) {
                                setCopyData(postV1PromTargetStudentList); // 전체 목록으로 초기화
                            }
                        }}
                    />
                    {(copyData?.info?.length ?? 0) > 0 ? <>
                        <div className="list_top">
                            <div className="d-flex gap-10px">
                                <div role="group" className="btn-group list_type">
                                    <button type="button" className={`btn btn-light ${gridList == true ? 'active' : ''} type_grid`} onClick={() => setGridList(true)}></button>
                                    <button type="button" className={`btn btn-light ${gridList == false ? 'active' : ''} type_list`} onClick={() => setGridList(false)}></button>
                                </div>
                                {/* <select className="form-select w-118px h-38px">
                                    <option disabled selected>정렬 선택</option>
                                </select> */}
                            </div>
                            <div className="d-flex gap-10px">
                                <button type="button" className="btn btn-light w-127px h-46px" onClick={handleAuditListManagement}> {t('auditStandardLabel')} </button>
                                <button type="button" className="btn btn-primary w-127px h-46px" onClick={handleAuditStart}> {t('startExam')} </button>
                            </div>
                        </div>

                        {/* grid / list 형태 * */}
                        {gridList ? <Grid copyData={copyData} photoQueries={photoQueries} selectedStudents={selectedIds} setSelectedStudents={setSelectedIds} /> : <List copyData={copyData} photoQueries={photoQueries} selectedStudents={selectedIds} setSelectedStudents={setSelectedIds} />}

                    </> : <div className="no_cand">
                        <img src={`${import.meta.env.VITE_URL_PATH}/assets/images/icon_action_taekwndo.png`} alt="" />
                        <h4> {t('noPromotionCandidates')} </h4>
                        <button className="btn btn-primary w-168px h-46px m-auto" onClick={handleStudentManagement}> {t('goToStdManage')} </button>
                    </div>}
                </div>
            </div>
        </FormProvider>
    )
}

export default OnlineAdvancementAudit;