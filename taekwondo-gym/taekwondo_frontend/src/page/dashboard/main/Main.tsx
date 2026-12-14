import { useEffect, useState } from 'react';
import CurrentStatusTraineesGrade from './features/CurrentStatusTraineesGrade';
import DashboardScreenTable from './features/DashboardScreenTable';
import MonthlyAttendanceStatusChart from './features/MonthlyAttendanceStatusChart';
import PassingExaminationChart from './features/PassingExaminationChart';
import PromotionExamPassRate3MonthChart from './features/PromotionExamPassRate3MonthChart';
import TotalTraineeChart from './features/TotalTraineeChart';
import { defaultPostV1DshbInfoApiForm, PostV1DshbInfoApiForm } from '../../../interface/dashboard';
import { gymInfo, jwtInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { usePostV1DshbInfo } from '../../../hooks/dashboard/usePostV1DshbIfno';
import { useModal } from '../../../common/hooks/useModal';
import SetDayModal from './mod/SetDayModal';
import dayjs from 'dayjs';
import 'dayjs/locale/ko';
import 'dayjs/locale/en';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useTranslation } from 'react-i18next';
import Select from 'react-select';
import CommonModal from '../../../common/mod/CommonModal';

const Main = () => {
  const { t, i18n } = useTranslation();

  dayjs.locale(i18n.language === 'ko' ? 'ko' : 'en');

  const jwt = useAtomValue(jwtInfo);
  const gym = useAtomValue(gymInfo);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const [searchParams, setSearchParams] = useState<PostV1DshbInfoApiForm>(
    defaultPostV1DshbInfoApiForm,
  );
  const { data: postV1DshbInfo } = usePostV1DshbInfo(searchParams);

  // 옵션 데이터 생성
  const yearOptions = Array.from({ length: 11 }, (_, i) => {
    const year = dayjs().year() - i;
    return {
      value: String(year), // value
      label: `${year}${t('year')}`, // 표시 텍스트
    };
  });

  useEffect(() => {
    const hasShownLoginAlert = sessionStorage.getItem('hasShownLoginAlert');

    if (!postV1DshbInfo) return;
    if (!jwt) return;

    if ( // 1. 첫 로그인 시 한 번만 수행 -> 관리자 / 사범의 경우 뜨지 않도록 구현 (대시보드 권한은 있어도 일정 관리 권한이 없을 수 있음)
      !hasShownLoginAlert &&
      !postV1DshbInfo?.info?.D_DAY &&
      jwt?.auth !== 'ROLE_MANAGER'
    ) {
      handleModal({
        isOpen: true,
        noHeader: true,
        className: 'invite_confirmation_alert',
        modalSize: 'md',
        contents: (
          <CommonModal
            title={t('inviteConfirmAlertTitle')}
            content={t('inviteConfirmAlertContent')}
            callback={() =>
              goToNavigation('advancement_management/advancement/schedule/management', {}, false)
            }
            oneButton={true}
            oneButtonText={t('saveButt')}
          />
        ),
        type: '',
      });

      // 3. 조건 상관없이 한 번 체크했으면 플래그 저장 (모달 중복 방지)
      sessionStorage.setItem('hasShownLoginAlert', 'true');
    }
  }, [postV1DshbInfo]);

  useEffect(() => {
    if (!jwt || !gym) return;
    setSearchParams({ ...searchParams, g_master_id: jwt?.sub ?? null, gym_id: gym?.gymId ?? null });
  }, [jwt, gym]);

  const handleGoToScheduleManagement = () => {
    // const newUrl = `${import.meta.env.VITE_URL_PATH}/advancement_management/advancement/schedule/management`;
    // window.open(newUrl, '_blank');
    goToNavigation('advancement_management/advancement/schedule/management', {}, false);
  };

  const handleSetDay = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      modalSize: 'md',
      className: 'pm_deletion_popup dashboard_screen_popup',
      contents: <SetDayModal GYM_MIN_ATT_DAYS={postV1DshbInfo?.info?.GYM_MIN_ATT_DAYS} />,
      type: '',
    });
  };

  return (
    <>
      <div className="body-box">
        <div className="dashboard_screen">
          <div className="dashboard_screen_content">
            <div className="row my_responsive_dashboard_pc">
              <div className="col-12 col-md-4 pe-0 my_dashboard_first">
                <div className="dashboard_screen_box">
                  <div className="dashboard_screen_heading pb30">
                    <h2> {t('totalStudent')} </h2>
                  </div>

                  {postV1DshbInfo?.info ? (
                    <TotalTraineeChart
                      STUDENT_ACTIVITY_ON_COUNT={postV1DshbInfo?.info?.STUDENT_ACTIVITY_ON_COUNT}
                      STUDENT_ACTIVITY_OFF_COUNT={postV1DshbInfo?.info?.STUDENT_ACTIVITY_OFF_COUNT}
                    />
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        padding: '50px',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <span style={{ fontWeight: 'bold' }}> {t('notStudent')} </span>
                      <span style={{ fontWeight: 'bold' }}> {t('addStudent')} </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="col-12 col-md-4 pl20 pe-0">
                <div className="dashboard_screen_box">
                  <div className="dashboard_screen_heading">
                    <h2> {t('nextAuditDay')} </h2>
                  </div>
                  <div className="promotion_date_info">
                    <div className="promotion_date_box">
                      <div className="promotion_date_box_icon">
                        <img
                          alt=""
                          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calendar_blue_icon.png`}
                        />
                      </div>
                      <h4>
                        {postV1DshbInfo &&
                          postV1DshbInfo?.info &&
                          postV1DshbInfo?.info?.PROM_SCH_YMD
                          ? dayjs(postV1DshbInfo?.info?.PROM_SCH_YMD).format(t('dateFormat'))
                          : t('setPromotionDate')}
                      </h4>
                    </div>
                  </div>
                  <div className="dashboard_screen_days">
                    <h3>
                      {!postV1DshbInfo?.info
                        ? '-'
                        : postV1DshbInfo?.info?.D_DAY === 'D-0'
                          ? 'D-DAY'
                          : postV1DshbInfo?.info?.D_DAY
                            ? postV1DshbInfo?.info.D_DAY + t('day')
                            : '-'}
                    </h3>
                  </div>
                  <div className="d-flex align-items-center justify-content-center">
                    <button
                      className="all_btn light_blue_btn height_40 width_101 p10"
                      onClick={handleGoToScheduleManagement}
                    >
                      {' '}
                      {t('setPromotionDate2')}{' '}
                    </button>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-4 pl20">
                <div className="dashboard_screen_box">
                  <div className="dashboard_screen_heading">
                    <h2> {t('attCount')} </h2>
                  </div>
                  <div className="promotion_date_info">
                    <div className="promotion_date_box">
                      <div className="promotion_date_box_icon">
                        <img
                          alt=""
                          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/profile_blue_icon.png`}
                        />
                      </div>
                      <h4> {t('minAtt')} </h4>
                    </div>
                  </div>
                  <div className="dashboard_screen_days">
                    <h3>
                      {!postV1DshbInfo?.info
                        ? t('pleaseRegister')
                        : postV1DshbInfo?.info?.GYM_MIN_ATT_DAYS
                          ? postV1DshbInfo?.info?.GYM_MIN_ATT_DAYS + t('days')
                          : t('pleaseRegister')}
                    </h3>
                    {/* {postV1DshbInfo?.info?.GYM_MIN_ATT_DAYS}{t('days')} */}
                  </div>
                  <div className="d-flex align-items-center justify-content-center">
                    <button
                      className="all_btn light_blue_btn height_40 width_101 p10"
                      onClick={handleSetDay}
                    >
                      {' '}
                      {t('setAttCount')}{' '}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/** 태블릿 반응형 레이아웃 */}
            <div className="my_responsive_dashboard">
              <div className="row">
                <div className="col-12 col-md-12">
                  <div className="dashboard_screen_box pb20">
                    <div className="dashboard_screen_heading pb30">
                      <h2> {t('totalStudentCount')} </h2>
                    </div>
                    <TotalTraineeChart
                      STUDENT_ACTIVITY_ON_COUNT={postV1DshbInfo?.info?.STUDENT_ACTIVITY_ON_COUNT}
                      STUDENT_ACTIVITY_OFF_COUNT={postV1DshbInfo?.info?.STUDENT_ACTIVITY_OFF_COUNT}
                    />
                  </div>
                </div>
              </div>
              <div className="row pt20">
                <div className="col-12 col-md-6 pe-0">
                  <div className="dashboard_screen_box pb10">
                    <div className="dashboard_screen_heading">
                      <h2> {t('nextAuditDay')} </h2>
                    </div>
                    <div className="promotion_date_info">
                      <div className="promotion_date_box">
                        <div className="promotion_date_box_icon">
                          <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calendar_blue_icon.png`}
                          />
                        </div>
                        <h4>
                          {postV1DshbInfo &&
                            postV1DshbInfo?.info &&
                            postV1DshbInfo?.info?.PROM_SCH_YMD
                            ? dayjs(postV1DshbInfo?.info?.PROM_SCH_YMD).format(t('dateFormat'))
                            : t('setPromotionDate')}
                        </h4>
                      </div>
                    </div>
                    <div className="dashboard_screen_days">
                      <h3>
                        {!postV1DshbInfo?.info
                          ? '-'
                          : postV1DshbInfo?.info?.D_DAY === 'D-0'
                            ? 'D-DAY'
                            : postV1DshbInfo?.info?.D_DAY
                              ? postV1DshbInfo?.info.D_DAY + t('day')
                              : '-'}
                      </h3>
                    </div>
                    <div className="d-flex align-items-center justify-content-center">
                      <button
                        className="all_btn light_blue_btn height_40 width_101 p10"
                        onClick={handleGoToScheduleManagement}
                      >
                        {' '}
                        {t('setPromotionDate2')}{' '}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-6 pl20">
                  <div className="dashboard_screen_box pb10">
                    <div className="dashboard_screen_heading">
                      <h2> {t('attCount')} </h2>
                    </div>
                    <div className="promotion_date_info">
                      <div className="promotion_date_box">
                        <div className="promotion_date_box_icon">
                          <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/profile_blue_icon.png`}
                          />
                        </div>
                        <h4> {t('minAtt')} </h4>
                      </div>
                    </div>
                    <div className="dashboard_screen_days">
                      <h3>
                        {!postV1DshbInfo?.info
                          ? '설정해 주세요'
                          : postV1DshbInfo?.info?.GYM_MIN_ATT_DAYS
                            ? postV1DshbInfo?.info?.GYM_MIN_ATT_DAYS + t('days')
                            : '설정해 주세요'}
                      </h3>
                    </div>
                    <div className="d-flex align-items-center justify-content-center">
                      <button
                        className="all_btn light_blue_btn height_40 width_101 p10"
                        onClick={handleSetDay}
                      >
                        {' '}
                        {t('setAttCount')}{' '}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/** 태블릿 반응형 레이아웃 끝 */}

            <div className="row pt20">
              <div className="col-12 col-md-6 pe-0">
                <div className="dashboard_screen_box pb10">
                  <div className="dashboard_screen_heading pb20 border_bottom">
                    <h2> {t('recent3MonthsPassRate')} </h2>
                  </div>
                  <PromotionExamPassRate3MonthChart a={postV1DshbInfo?.a} />
                </div>
              </div>
              <div className="col-12 col-md-6 pl20">
                <div className="dashboard_screen_box pb10">
                  {/* <div className="dashboard_screen_heading pb20 border_bottom">
                                                            <h2>최근 3개월 승급 심사 합격 현황 fff</h2>
                                                        </div> */}
                  <div className="chart_title_border">
                    <PassingExaminationChart a={postV1DshbInfo?.a} />
                  </div>
                </div>
              </div>
            </div>
            <div className="row pt20">
              <div className="col-12 col-md-12">
                <div className="dashboard_screen_box pb20">
                  <div className="dashboard_screen_heading pb6 border_bottom d-flex justify-content-between align-items-center">
                    <h2> {t('monthAttStatus')} </h2>
                    <div className="form_row width_160 height_46">
                      {/** 기존 양식 */}
                      {/* <select
                                            className="form-select formSelectField"
                                            onChange={(e) =>
                                                setSearchParams({ ...searchParams, target_year: e.target.value })
                                            }
                                        >
                                            {Array.from({ length: 11 }, (_, i) => {
                                                const year = dayjs().year() - i;
                                                const isCurrentYear = String(year) === String(searchParams.target_year);
                                                return (
                                                    <option key={year} value={year}>
                                                        {year}{t('year')}
                                                    </option>
                                                );
                                            })}
                                        </select> */}
                      <Select
                        // className="form-select formSelectField"
                        classNamePrefix="my_custom_select"
                        options={yearOptions}
                        defaultValue={yearOptions[0]}
                        onChange={(option) =>
                          setSearchParams({
                            ...searchParams,
                            target_year: option?.value ?? yearOptions[0].value,
                          })
                        }
                        placeholder={t('selectYear')}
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
                    </div>
                  </div>
                  <MonthlyAttendanceStatusChart b={postV1DshbInfo?.b} />
                </div>
              </div>
            </div>
            {/* table row */}
            <div className="row pt20">
              <div className="col-12 col-md-12">
                <div className="dashboard_screen_box">
                  <DashboardScreenTable c={postV1DshbInfo?.c} />
                </div>
              </div>
            </div>
            <div className="row pt20">
              <div className="col-12 col-md-12">
                <div className="dashboard_screen_box pb10">
                  <div className="dashboard_screen_heading pb20 border_bottom d-flex justify-content-between align-items-center">
                    <h2> {t('studentsByRank')} </h2>
                  </div>
                  <CurrentStatusTraineesGrade d={postV1DshbInfo?.d} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Main;
