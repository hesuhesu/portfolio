import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useModal } from '../../../common/hooks/useModal';
import {
  defaultPostV1StudentAttSelectApiForm,
  GymUserInfo,
  PostV1StudentAttSelectApiForm,
} from '../../../interface/student_management';
import { getDaysSinceEntry } from '../../../common/utils/dayjs';
import { usePostV1StudentAttSelect } from '../../../hooks/student_management/usePostV1StudentAttSelect';
import dayjs from 'dayjs';
import AttendanceCalendar from '../../../common/components/attendance_calendar/AttendanceCalendar';
import { useEffect, useState } from 'react';
import { useSetAtom } from 'jotai';
import { showToastAtom } from '../../../common/state';
import { usePostV1StudentAttInsert } from '../../../hooks/student_management/usePostV1StudentAttInsert';
import { usePostV1StudentAttDelete } from '../../../hooks/student_management/usePostV1StudentAttDelete';
import { usePostV1StudentAttSelectAll } from '../../../hooks/student_management/usePostV1StudentAttSelectAll';
import { useQueryClient } from '@tanstack/react-query';
import { AttendTrendChart } from '../../../publishing/raheel/AttendTrendChart';
import { usePostV1StudentAttSelectMonth } from '../../../hooks/student_management/usePostV1StudentAttSelectMonth';
import { useTranslation } from 'react-i18next';
import { usePostV1StudentAttDetailInfo } from '../../../hooks/student_management/usePostV1StudentAttDetailInfo';
import Select from 'react-select';

const AttendanceManagementModal = ({ item }: { item: GymUserInfo }) => {
  const { t } = useTranslation();

  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
  const { resetModal } = useModal();
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [searchParams, setSearchParams] = useState<PostV1StudentAttSelectApiForm>({
    ...defaultPostV1StudentAttSelectApiForm,
    student_id: item.STUDENT_ID,
    gym_user_seq: item.GYM_USER_SEQ,
    g_master_id: item.G_MASTER_ID,
    gym_id: item.GYM_ID,
  });
  const [searchParamsMonth, setSearchParamsMonth] = useState<PostV1StudentAttSelectApiForm>({
    ...defaultPostV1StudentAttSelectApiForm,
    student_id: item.STUDENT_ID,
    gym_user_seq: item.GYM_USER_SEQ,
    g_master_id: item.G_MASTER_ID,
    gym_id: item.GYM_ID,
    search_m: null,
  });
  const { data: postV1StudentAttDetailInfo } = usePostV1StudentAttDetailInfo({
    gym_id: item.GYM_ID,
    g_master_id: item.G_MASTER_ID,
    student_id: item.STUDENT_ID,
    gym_user_seq: item.GYM_USER_SEQ,
  });
  const { data: postV1StudentAttSelect } = usePostV1StudentAttSelect(searchParams);
  const { data: postV1StudentAttSelectMonth } = usePostV1StudentAttSelectMonth(searchParamsMonth);
  const { data: postV1StudentAttSelectAll } = usePostV1StudentAttSelectAll({
    student_id: item.STUDENT_ID,
    gym_user_seq: item.GYM_USER_SEQ,
    gym_id: item.GYM_ID,
    g_master_id: item.G_MASTER_ID,
    search_y: null,
    search_m: null,
  });
  const { mutate: postV1StudentAttInsert } = usePostV1StudentAttInsert();
  const { mutate: postV1StudentAttDelete } = usePostV1StudentAttDelete();

  const handleCancel = () => resetModal(1);

  const handleAbsence = () => {
    // 출석 삭제 로직
    if (selectedDates?.length === 0) {
      showToast({
        string: t('selectDatesToEdit'),
        type: 1,
      });
      return;
    }
    console.log(
      selectedDates,
      selectedDates?.map((date) => date.split('-')[2].padStart(2, '0')).join(','),
    );
    postV1StudentAttDelete(
      {
        student_id: item.STUDENT_ID,
        gym_user_seq: item.GYM_USER_SEQ,
        gym_id: item.GYM_ID,
        g_master_id: item.G_MASTER_ID,
        att_day_ym: `${searchParams?.search_y}-${searchParams?.search_m}`,
        att_day_d:
          selectedDates?.map((date) => date.split('-')[2].padStart(2, '0')).join(',') ?? '',
      },
      {
        onSuccess: (res) => {
          if (Number(res?.data?.code) === 1000) {
            showToast({
              string: t('absentDatesProcessed', { selectedDates }),
              type: 0,
            });
            setSelectedDates([]);
            return;
          }
        },
      },
    );
  };

  const handleAttendance = () => {
    // 출석 등록 로직
    if (selectedDates?.length === 0) {
      showToast({
        string: t('selectDatesToEdit'),
        type: 1,
      });
      return;
    }
    console.log(
      selectedDates,
      selectedDates?.map((date) => date.split('-')[2].padStart(2, '0')).join(','),
    );
    postV1StudentAttInsert(
      {
        student_id: item.STUDENT_ID,
        gym_user_seq: item.GYM_USER_SEQ,
        gym_id: item.GYM_ID,
        g_master_id: item.G_MASTER_ID,
        att_day_ym: `${searchParams?.search_y}-${searchParams?.search_m}`,
        att_day_d:
          selectedDates?.map((date) => date.split('-')[2].padStart(2, '0')).join(',') ?? '',
      },
      {
        onSuccess: (res) => {
          if (Number(res?.data?.code) === 1000) {
            showToast({
              string: t('attendanceDatesProcessed', { selectedDates }),
              type: 0,
            });
            setSelectedDates([]);
            return;
          }
        },
      },
    );
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 21 }, (_, i) => currentYear - i);

  return (
    <Modal.Body>
      <button
        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
        onClick={handleCancel}
      >
        <img alt="" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} />
      </button>
      <div className="view_details_popup_content">
        <h2 className="color_black2 fs24 fw-700 line_height pb30 text-center font_pretendard mb-0">
          {t('attStatus')}
        </h2>
        <div className="view_details_header">
          <div className="d-flex align-items-center gap-5">
            <div className="view_details_list">
              <div className="d-flex align-items-center">
                <h4 className="mb-0"> {t('student')} </h4>
                <h4 className="mb-0 text-primary">{item.GYM_USER_NAME}</h4>
              </div>
            </div>
            <div className="view_details_list">
              <div className="d-flex align-items-center">
                <h4 className="mb-0"> {t('level')} </h4>
                <h4 className="mb-0 text-primary">
                  {Number(item.GYM_USER_DAN) !== 0
                    ? item.GYM_USER_DAN + t('dan')
                    : Number(item.GYM_USER_POOM) !== 0
                      ? item.GYM_USER_POOM + t('poom')
                      : Number(item.GYM_USER_GEUB) !== 0
                        ? item.GYM_USER_GEUB + t('geub')
                        : ''}
                </h4>
              </div>
            </div>
          </div>
        </div>

        <div className="row view_details_popup_body">
          <div className="col-12 col-md-6">
            <h2 className="text-center color_black2 fs20 line_height fw-700 mb-0 pb24 font_pretendard">
              {t('totalAttendanceStatus')}
            </h2>
            <div className="vd_popup_body_content">
              <h2 className="mb-0"> {t('cumulativeInfo')} </h2>

              <div className="row">
                <div className="col-12 col-md-4">
                  <div className="cumulative_info_box text-center">
                    <p className="mb-0">
                      {t('atGym')} <br /> {t('daysSinceRegistered')}
                    </p>
                    <h4 className="mb-0">
                      {getDaysSinceEntry(item.GYM_USER_ENTRY_YMD)}
                      {t('dayCount')}
                    </h4>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="cumulative_info_box">
                    <p className="mb-0">
                      {t('untilNow')} <br /> {t('attDays')}
                    </p>
                    <h4 className="mb-0">
                      {postV1StudentAttSelectAll?.info?.length}
                      {t('day')}
                    </h4>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="cumulative_info_box">
                    <p className="mb-0">
                      {t('all')} <br /> {t('attRate')}
                    </p>
                    <h4 className="mb-0">
                      {(() => {
                        const attended = postV1StudentAttSelectAll?.info?.length ?? 0;
                        const days = Number(getDaysSinceEntry(item.GYM_USER_ENTRY_YMD)) || 1;
                        const pct = (attended / days) * 100;

                        // 유효숫자 4자리까지 반올림 → "99.99", "100.0" 등
                        // 끝의 불필요한 0과 점(.) 제거 → "100"
                        return pct.toPrecision(4).replace(/\.?0+$/, '');
                      })()}
                      %
                    </h4>
                  </div>
                </div>
              </div>

              <div className="vd_prograss_bar">
                <h4 className="mb-0"> {t('promotionInfo')} </h4>
                <div className="progress">
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{
                      width: `${Math.round((postV1StudentAttDetailInfo?.info?.ATT_COUNT / postV1StudentAttDetailInfo?.info?.GYM_MIN_ATT_DAYS) * 100)}%`,
                    }}
                    aria-valuenow={postV1StudentAttDetailInfo?.info?.ATT_COUNT}
                    aria-valuemin={0}
                    aria-valuemax={postV1StudentAttDetailInfo?.info?.GYM_MIN_ATT_DAYS}
                  >
                    {Math.round(
                      (postV1StudentAttDetailInfo?.info?.ATT_COUNT /
                        postV1StudentAttDetailInfo?.info?.GYM_MIN_ATT_DAYS) *
                        100,
                    )}
                    %
                  </div>
                </div>

                <div className="vd_prograss_bar_text flex align-items-center justify-content-center pt-3">
                  <p className="mb-0"> {t('daysLeftForNextPromotion')} </p>
                  <strong>
                    {postV1StudentAttDetailInfo?.info?.GYM_MIN_ATT_DAYS -
                      postV1StudentAttDetailInfo?.info?.ATT_COUNT <
                    0
                      ? '0'
                      : postV1StudentAttDetailInfo?.info?.GYM_MIN_ATT_DAYS -
                        postV1StudentAttDetailInfo?.info?.ATT_COUNT}
                    일
                  </strong>
                </div>
              </div>

              <div className="attendence_trend">
                <h2 className="mb-0"> {t('attendanceTrend')} </h2>
                <div className="attendence_trend_box">
                  <div className="my_chart_filter_wrap">
                    <div className="my_chart_filter">
                      {/* <select
                        className="form-select formSelectField"
                        onChange={(e) =>
                          setSearchParamsMonth({
                            ...searchParamsMonth,
                            search_y: String(e.target.value),
                          })
                        }
                      >
                        {years.map((year) => (
                          <option key={year} value={year}>
                            {year}
                            {t('enDelYear')}
                          </option>
                        ))}
                      </select> */}
                      <Select
                        options={years.map((year) => ({
                          value: year.toString(),
                          label: `${year}${t('enDelYear')}`,
                        }))}
                        defaultValue={{
                          value: years[0].toString(),
                          label: `${years[0]}${t('enDelYear')}`,
                        }} // 첫 번째 연도 기본 선택
                        classNamePrefix="my_custom_select"
                        className="width_120"
                        // className="form-select formSelectField"
                        isClearable={false}
                        isSearchable={false}
                        menuPlacement="top"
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
                        onChange={(val) =>
                          setSearchParamsMonth({
                            ...searchParamsMonth,
                            search_y: val ? val.value : '',
                          })
                        }
                      />
                    </div>
                  </div>

                  <AttendTrendChart postV1StudentAttSelectMonth={postV1StudentAttSelectMonth} />
                  {/* <h4 className="mb-0"> api 348*179 </h4> */}
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <h2 className="color_black2 fs20 line_height fw-700 text-center mb-0 pb24 font_pretendard">
              {t('monthAttStatus')}
            </h2>
            <div className="vd_popup_body_content bg_color_gray">
              <h2 className="mb-0">{t('monthAttStatus')}</h2>

              <div className="attendance_bar">
                <p className="mb-0">
                  {t('monthAttStatusFormat', {
                    year: searchParams?.search_y,
                    month: t(`months.${parseInt(searchParams?.search_m ?? '', 10)}`),
                  })}
                </p>
                <strong className="color_blue fs14 fw-700 line_height">
                  {postV1StudentAttSelect?.info?.length}
                  {t('day')}
                </strong>
              </div>
              <div className="date_picker_main">
                <h2 className="mb-0"> {t('attendanceRecordAndEdit')} </h2>

                <div className="date_picker_box">
                  {/* <input type="date" className="custom-datepicker" /> */}
                  <AttendanceCalendar
                    setMonth={(month) => {
                      // console.log("현재 달:", month); // 2025-06 등
                      const [search_y, search_m] = month.split('-');
                      setSearchParams({ ...searchParams, search_y: search_y, search_m: search_m });
                      setSelectedDates([]);
                    }}
                    onClickDate={(dates) => {
                      setSelectedDates(dates);
                    }}
                    presentDates={postV1StudentAttSelect?.info?.map((item: { att_day: string }) =>
                      dayjs(item.att_day, 'YYYYMMDD').format('YYYY-MM-DD'),
                    )}
                    selectedDates={selectedDates}
                    setSelectedDates={setSelectedDates}
                    registerDate={item?.GYM_USER_ENTRY_YMD}
                  />
                </div>
              </div>

              <div className="pt-3 flex align-items-center justify-content-center gap-2">
                <button className="all_btn all_btn_small width_135" onClick={handleAbsence}>
                  {t('absentDate')}
                </button>
                <button
                  className="all_btn all_btn_small blue_btn width_135"
                  onClick={handleAttendance}
                >
                  {t('attendDate')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal.Body>
  );
};

export default AttendanceManagementModal;
