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
import { useTranslation } from 'react-i18next';

interface FilterForm {
  gym_user_dan: string;
  gym_user_geub: string;
  keyword: string;
}

const AdvancementTargetList = () => {

  const { t } = useTranslation();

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

    const filtered = postV1PromTargetStudentList?.info?.filter((student: PostV1PromTargetStudentListFormItem) => {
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

  const handleStudentManagement = () => {
    // const newUrl = `${import.meta.env.VITE_URL_PATH}/student/search`;
    // window.open(newUrl, '_blank');
    goToNavigation('student/search', {}, false);
  }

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
                  <button type="button" className={`btn btn-light ${gridList == true ? 'active' : ''} type_grid`} onClick={() => { setGridList(true); setSelectedIds([]) }}></button>
                  <button type="button" className={`btn btn-light ${gridList == false ? 'active' : ''} type_list`} onClick={() => { setGridList(false); setSelectedIds([]) }}></button>
                </div>
                {/* <select className="form-select w-118px h-38px">
                                    <option disabled selected>정렬 선택</option>
                                </select> */}
              </div>
              {/* <div className="d-flex gap-10px">
                                <button type="button" className="btn btn-light w-127px h-46px">심사 항목 관리</button>
                                <button type="button" className="btn btn-primary w-127px h-46px">심사 시작 하기</button>
                            </div> */}
            </div>

            {/* grid / list 형태 * */}
            {gridList ? <Grid copyData={copyData} photoQueries={photoQueries} /> : <List copyData={copyData} photoQueries={photoQueries} />}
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

export default AdvancementTargetList;