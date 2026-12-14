import { useAtomValue } from 'jotai';
import { gymInfo, jwtInfo } from '../../../common/state';
import Header from './features/Header';
import List from './features/List';
import Middle from './features/Middle';
import { defaultPostV1StudentSelectApiForm, GymUserInfo, PostV1StudentSelectApiForm, PostV1StudentSelectForm } from '../../../interface/student_management';
import { useEffect, useMemo, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useGetV1CommonNationCode } from '../../../hooks/common/useGetV1CommonNationCode';
import { usePostV1StudentSelectAll } from '../../../hooks/student_management/usePostV1StudentSelectAll';
import { useStudentPhotos } from '../../../hooks/student_management/useStudentPhotos';

// import styles from './InitialStampSetting.module.css';

interface Filter {
    gym_user_dan: string;
    gym_user_geub: string;
    gym_user_srvc_stts: string;
    keyword: string;
}

const Search = () => {
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const [searchParams, setSearchParams] = useState<PostV1StudentSelectApiForm>(defaultPostV1StudentSelectApiForm);
    const form = useForm<Filter>({ defaultValues: { gym_user_dan: '', gym_user_geub: '', gym_user_srvc_stts: '', keyword: '' } });
    const { data: postV1StudentSelect } = usePostV1StudentSelectAll(searchParams);
    const [copyData, setCopyData] = useState<PostV1StudentSelectForm | null>(null);
    const { data: getV1CommonNationCode } = useGetV1CommonNationCode();

    const rawPhotoQueries = useStudentPhotos(postV1StudentSelect);
    // Attach studentId to each photo query result if possible
    const photoQueries = useMemo(() => {
        if (!postV1StudentSelect?.info) return [];
        return rawPhotoQueries.map((query, idx) => ({
            ...query,
            studentId: postV1StudentSelect.info[idx]?.GYM_USER_ID ?? '',
        }));
    }, [rawPhotoQueries, postV1StudentSelect]);

    useEffect(() => {
        if (!jwt || !gym) return;
        setSearchParams({
            g_master_id: jwt?.sub || null,
            gym_id: gym?.gymId || null,
        });
    }, [jwt, gym]);

    useEffect(() => {
        if (!postV1StudentSelect) return;
        setCopyData(postV1StudentSelect);
    }, [postV1StudentSelect]);

    const onSubmit = (data: Filter) => {
        if (!postV1StudentSelect) return;
        console.log('onSubmit', data);
        const filtered = postV1StudentSelect.info.filter((student: GymUserInfo) => {
            const { gym_user_dan, gym_user_geub, gym_user_srvc_stts, keyword } = data;

            // 단/품/급 모두 무시하는 조건
            const ignoreDanGeub = !gym_user_dan && !gym_user_geub;

            let matchesDan = true;
            let matchesGeub = true;

            if (!ignoreDanGeub) {
                if (gym_user_dan) {
                    if (gym_user_dan.includes('단')) {
                        matchesDan = String(student.GYM_USER_DAN) === gym_user_dan.replace('단', '');
                    } else if (gym_user_dan.includes('품')) {
                        matchesDan = String(student.GYM_USER_POOM) === gym_user_dan.replace('품', '');
                    }
                } else {
                    // ""일 때는 단/품 둘 다 없어야 함 (급만 있는 상태)
                    matchesDan =
                        (!student.GYM_USER_DAN || Number(student.GYM_USER_DAN) === 0) &&
                        (!student.GYM_USER_POOM || Number(student.GYM_USER_POOM) === 0);
                }

                if (gym_user_geub) {
                    matchesGeub = String(student.GYM_USER_GEUB) === gym_user_geub;
                }
            }

            const matchesStatus = gym_user_srvc_stts
                ? student.GYM_USER_SRVC_STTS === gym_user_srvc_stts
                : true;

            const matchesKeyword = keyword
                ? student.GYM_USER_NAME?.includes(keyword) || student.GYM_USER_EML?.includes(keyword)
                : true;

            return matchesDan && matchesGeub && matchesStatus && matchesKeyword;
        });

        setCopyData({
            ...copyData,
            info: filtered ?? [],
        });
    };


    return (
        <FormProvider {...form}>
            <div className="body-box">
                <div className="trainee_list_main">
                    <Header onSubmit={onSubmit} onReset={() => {
                        if (postV1StudentSelect) {
                            setCopyData(postV1StudentSelect); // 전체 목록으로 초기화
                        }
                    }} />
                    <Middle getV1CommonNationCode={getV1CommonNationCode} data={copyData}/>
                    <List data={copyData} getV1CommonNationCode={getV1CommonNationCode} photoQueries={photoQueries} />
                </div>
            </div>
        </FormProvider>
    );
}

export default Search;
