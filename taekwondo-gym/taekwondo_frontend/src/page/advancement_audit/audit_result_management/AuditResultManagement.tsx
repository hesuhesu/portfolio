import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import Filter from "./features/Filter";
import List from "./features/List";
import { usePostV1StudentResultSelectSave } from "../../../hooks/student_advancement_management/usePostV1StudentResultSelectSave";
import { PostV1StudentResultSelectSaveForm, PostV1StudentResultSelectSaveFormInfo } from "../../../interface/student_audit_management";
import { gymInfo, jwtInfo } from "../../../common/state";
import { useAtomValue } from "jotai";
import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import { useTranslation } from 'react-i18next';

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

interface FilterForm {
    gym_user_dan: string;
    gym_user_geub: string;
    result_gbn: string;
    search_result_ymd_start: string;
    search_result_ymd_end: string;
    keyword: string;
}

const AuditResultManagement = () => {

    const { t } = useTranslation();

    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const form = useForm<FilterForm>({
        defaultValues: {
            gym_user_dan: '',
            gym_user_geub: '',
            search_result_ymd_start: '',
            search_result_ymd_end: '',
            result_gbn: '',
            keyword: ''
        }
    });
    const { data: postV1StudentResultSelectSave } = usePostV1StudentResultSelectSave({ g_master_id: jwt?.sub ?? null, gym_id: gym?.gymId ?? null });
    // const { data: postV1StudentAuditSelectResult } = usePostV1StudentAuditSelectResult({ g_master_id: jwt?.sub ?? null, gym_id: gym?.gymId ?? null });
    const [copyData, setCopyData] = useState<PostV1StudentResultSelectSaveForm | null>(null);

    useEffect(() => {
        if (!postV1StudentResultSelectSave) return;
        setCopyData(postV1StudentResultSelectSave);
    }, [postV1StudentResultSelectSave]);

    const onSubmit = (data: FilterForm) => {
        if (!postV1StudentResultSelectSave) return;

        const filtered = postV1StudentResultSelectSave?.info?.filter((student: PostV1StudentResultSelectSaveFormInfo) => {
            const {
                gym_user_dan,
                gym_user_geub,
                result_gbn,
                search_result_ymd_start,
                search_result_ymd_end,
                keyword,
            } = data;

            // 단/품/급 무시 조건
            const ignoreDanGeub = !gym_user_dan && !gym_user_geub;

            let matchesDan = true;
            let matchesGeub = true;

            if (!ignoreDanGeub) {
                if (gym_user_dan) {
                    if (gym_user_dan.includes(t('dan'))) {
                        matchesDan = String(student.GYM_USER_DAN) === gym_user_dan.replace(t('dan'), '');
                    } else if (gym_user_dan.includes(t('poom'))) {
                        matchesDan = String(student.GYM_USER_POOM) === gym_user_dan.replace(t('poom'), '');
                    }
                } else {
                    matchesDan =
                        (!student.GYM_USER_DAN || Number(student.GYM_USER_DAN) === 0) &&
                        (!student.GYM_USER_POOM || Number(student.GYM_USER_POOM) === 0);
                }

                if (gym_user_geub) {
                    matchesGeub = String(student.GYM_USER_GEUB) === gym_user_geub;
                }
            }

            const matchesStatus = result_gbn
                ? student.RESULT_GBN === result_gbn
                : true;

            const matchesKeyword = keyword
                ? student.GYM_USER_NAME?.includes(keyword)
                : true;

            const matchesDate = (() => {
                if (!search_result_ymd_start && !search_result_ymd_end) return true;
                const resultDate = dayjs(student.RESULT_YMD);
                const startDate = search_result_ymd_start ? dayjs(search_result_ymd_start) : null;
                const endDate = search_result_ymd_end ? dayjs(search_result_ymd_end) : null;

                if (startDate && endDate) {
                    return resultDate.isSameOrAfter(startDate, 'day') && resultDate.isSameOrBefore(endDate, 'day');
                }
                if (startDate) {
                    return resultDate.isSameOrAfter(startDate, 'day');
                }
                if (endDate) {
                    return resultDate.isSameOrBefore(endDate, 'day');
                }
                return true;
            })();

            return matchesDan && matchesGeub && matchesStatus && matchesKeyword && matchesDate;
        });

        setCopyData({
            ...copyData,
            info: filtered ?? [],
        });
    };

    return <FormProvider {...form}>
        <div className="body-box">
            <div className="list_screen">
                <h2 className="filter_heading">{t('viewExamResults')}</h2>
                <Filter
                    onSubmit={onSubmit}
                    onReset={() => {
                        if (postV1StudentResultSelectSave) {
                            setCopyData(postV1StudentResultSelectSave); // 전체 목록으로 초기화
                        }
                    }}
                />
                <List data={copyData} />
            </div>
        </div></FormProvider>
}

export default AuditResultManagement;