import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useModal } from '../../../common/hooks/useModal';
import { defaultPostV1StudentAttSelectApiForm, GymUserInfo, PostV1StudentAttSelectApiForm } from '../../../interface/student_management';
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

const AttendanceManagementModal = ({ item }: { item: GymUserInfo }) => {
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
  const { data: postV1StudentAttSelect } = usePostV1StudentAttSelect(
    searchParams
  );
  const { data: postV1StudentAttSelectAll } = usePostV1StudentAttSelectAll(
    {
      student_id: item.STUDENT_ID,
      gym_user_seq: item.GYM_USER_SEQ,
      gym_id: item.GYM_ID,
      g_master_id: item.G_MASTER_ID,
      search_y: null,
      search_m: null,
    }
  );
  const { mutate: postV1StudentAttInsert } = usePostV1StudentAttInsert();
  const { mutate: postV1StudentAttDelete } = usePostV1StudentAttDelete();

  const handleCancel = () => resetModal(1);

  const handleAbsence = () => { // 출석 삭제 로직
    if (selectedDates?.length === 0) {
      showToast({
        string: '수정할 날짜들을 선택해 주세요.',
        type: 1
      })
      return;
    }
    console.log(selectedDates, selectedDates?.map(date => date.split('-')[2].padStart(2, '0')).join(','));
    postV1StudentAttDelete({
      student_id: item.STUDENT_ID,
      gym_user_seq: item.GYM_USER_SEQ,
      gym_id: item.GYM_ID,
      g_master_id: item.G_MASTER_ID,
      att_day_ym: `${searchParams?.search_y}-${searchParams?.search_m}`,
      att_day_d: selectedDates?.map(date => date.split('-')[2].padStart(2, '0')).join(',') ?? '',
    }, {
      onSuccess: (res) => {
        if (Number(res?.data?.code) === 1000) {
          qc.invalidateQueries({
            queryKey: ['postV1StudentAttSelect'],
          });
          qc.invalidateQueries({
            queryKey: ['postV1StudentAttSelectAll'],
          });
          showToast({
            string: `${selectedDates} 날짜가 결석 처리되었습니다.`,
            type: 0
          })
          setSelectedDates([]);
          return;
        }
        showToast({
          string: '결석 처리에 실패하였습니다.',
          type: 1
        })
      }, onError: () => {
        showToast({
          string: '결석 처리에 실패하였습니다.',
          type: 1
        })
      }
    })
  }

  const handleAttendance = () => { // 출석 등록 로직
    if (selectedDates?.length === 0) {
      showToast({
        string: '수정할 날짜들을 선택해 주세요.',
        type: 1
      })
      return;
    }
    console.log(selectedDates, selectedDates?.map(date => date.split('-')[2].padStart(2, '0')).join(','));
    postV1StudentAttInsert({
      student_id: item.STUDENT_ID,
      gym_user_seq: item.GYM_USER_SEQ,
      gym_id: item.GYM_ID,
      g_master_id: item.G_MASTER_ID,
      att_day_ym: `${searchParams?.search_y}-${searchParams?.search_m}`,
      att_day_d: selectedDates?.map(date => date.split('-')[2].padStart(2, '0')).join(',') ?? '',
    }, {
      onSuccess: (res) => {
        if (Number(res?.data?.code) === 1000) {
          qc.invalidateQueries({
            queryKey: ['postV1StudentAttSelect'],
          });
          qc.invalidateQueries({
            queryKey: ['postV1StudentAttSelectAll'],
          });
          showToast({
            string: `${selectedDates} 날짜가 출석 처리되었습니다.`,
            type: 0
          })
          setSelectedDates([]);
          return;
        }
        showToast({
          string: '출석 처리에 실패하였습니다.',
          type: 1
        })
      }, onError: () => {
        showToast({
          string: '출석 처리에 실패하였습니다.',
          type: 1
        })
      }
    })
  }

  return (
    <Modal.Body>
      <button
        className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
        onClick={handleCancel}
      >
        <img
          alt=""
          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
        />
      </button>
      <div className="view_details_popup_content">
        <h2 className="color_black2 fs24 fw-700 line_height pb30 text-center font_pretendard mb-0">
          출석 현황
        </h2>
        <div className="view_details_header">
          <div className="d-flex align-items-center gap-5">
            <div className="view_details_list">
              <div className="d-flex align-items-center">
                <h4 className="mb-0">수련생</h4>
                <h4 className="mb-0 text-primary">{item.GYM_USER_NAME}</h4>
              </div>
            </div>
            <div className="view_details_list">
              <div className="d-flex align-items-center">
                <h4 className="mb-0">품계</h4>
                <h4 className="mb-0 text-primary">
                  {Number(item.GYM_USER_DAN) !== 0
                    ? `${item.GYM_USER_DAN}단`
                    : Number(item.GYM_USER_POOM) !== 0
                      ? `${item.GYM_USER_POOM}품`
                      : Number(item.GYM_USER_GEUB) !== 0
                        ? `${item.GYM_USER_GEUB}급`
                        : ''}
                </h4>
              </div>
            </div>
          </div>
        </div>

        <div className="row view_details_popup_body">
          <div className="col-12 col-md-6">
            <h2 className="text-center color_black2 fs20 line_height fw-700 mb-0 pb24 font_pretendard">
              전체 출석 현황
            </h2>
            <div className="vd_popup_body_content">
              <h2 className="mb-0">누적 정보</h2>

              <div className="row">
                <div className="col-12 col-md-4">
                  <div className="cumulative_info_box text-center">
                    <p className="mb-0">
                      도장에 <br /> 등록한지
                    </p>
                    <h4 className="mb-0">{getDaysSinceEntry(item.GYM_USER_ENTRY_YMD)}일 째</h4>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="cumulative_info_box">
                    <p className="mb-0">
                      지금까지 <br /> 출석일수
                    </p>
                    <h4 className="mb-0">{postV1StudentAttSelectAll?.info?.length}일</h4>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="cumulative_info_box">
                    <p className="mb-0">
                      전체 <br /> 출석률(%)
                    </p>
                    <h4 className="mb-0">
                      {(() => {
                        const attended = postV1StudentAttSelectAll?.info?.length ?? 0;
                        const days = Number(getDaysSinceEntry(item.GYM_USER_ENTRY_YMD)) || 1;
                        const pct = (attended / days) * 100;

                        // 유효숫자 4자리까지 반올림 → "99.99", "100.0" 등
                        // 끝의 불필요한 0과 점(.) 제거 → "100"
                        return pct
                          .toPrecision(4)
                          .replace(/\.?0+$/, '');
                      })()}%
                    </h4>
                  </div>
                </div>
              </div>

              <div className="vd_prograss_bar">
                <h4 className="mb-0">승급 관련 정보</h4>
                <div className="progress">
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{ width: '30%' }}
                    aria-valuenow={30}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    30%
                  </div>
                </div>

                <div className="vd_prograss_bar_text flex align-items-center justify-content-center pt-3">
                  <p className="mb-0">다음 승급일까지 남은 출석일 수</p>
                  <strong>0일</strong>
                </div>
              </div>

              <div className="attendence_trend">
                <h2 className="mb-0">출석 추이</h2>
                <div className="attendence_trend_box">
                  <h4 className="mb-0"> api 348*179 </h4>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <h2 className="color_black2 fs20 line_height fw-700 text-center mb-0 pb24 font_pretendard">
              월별 출석 현황
            </h2>
            <div className="vd_popup_body_content bg_color_gray">
              <h2 className="mb-0">월별 출석 현황</h2>

              <div className="attendance_bar">
                <p className="mb-0">{searchParams?.search_y}년 {searchParams?.search_m}월 출석일</p>
                <strong className="color_blue fs14 fw-700 line_height">
                  {postV1StudentAttSelect?.info?.length}일
                </strong>
              </div>
              <div className="date_picker_main">
                <h2 className="mb-0">출석 기록 및 기록 수정</h2>

                <div className="date_picker_box">
                  {/* <input type="date" className="custom-datepicker" /> */}
                  <AttendanceCalendar
                    setMonth={(month) => {
                      console.log("현재 달:", month); // 2025-06 등
                      const [search_y, search_m] = month.split('-');
                      setSearchParams({ ...searchParams, search_y: search_y, search_m: search_m })
                      setSelectedDates([]);
                    }}
                    onClickDate={(dates) => {
                      setSelectedDates(dates);
                    }}
                    presentDates={postV1StudentAttSelect?.info?.map((item: { att_day: string }) =>
                      dayjs(item.att_day, 'YYYYMMDD').format('YYYY-MM-DD')
                    )}
                    selectedDates={selectedDates}
                    setSelectedDates={setSelectedDates}
                  />
                </div>
              </div>

              <div className="pt-3 flex align-items-center justify-content-center gap-2">
                <button className="all_btn all_btn_small width_135" onClick={handleAbsence}>
                  선택 날짜 결석 처리
                </button>
                <button className="all_btn all_btn_small blue_btn width_135" onClick={handleAttendance}>
                  선택 날짜 출석 처리
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal.Body >
  );
}

export default AttendanceManagementModal;
