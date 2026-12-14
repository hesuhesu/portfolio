import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { usePostUsageStatusStudentHospitalTransfer } from '../../../../hooks/usage-status/usePostUsageStatusStudentHospitalTransfer';
import {
  defaultPostUsageStatusStudentHospitalTransferApiForm,
  PostUsageStatusStudentHospitalTransferApiForm,
} from '../../../../interface/usage-status';
import { Row } from '../features/Right/TabContainer';
import { useGetUsageStatusStudentHospitalTransferOid } from '../../../../hooks/usage-status/useGetUsageStatusStudentHospitalTransferOid';
import { useEffect } from 'react';
import dayjs from 'dayjs';
import {
  defaultGetWorkerApiForm,
  GetWorkerForm,
} from '../../../../interface/worker';
import { useGetWorker } from '../../../../hooks/worker/useGetWorker';
import { schoolInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';

const EmergencyDetailModal = ({
  data,
  isOpen,
  onClose,
}: {
  data: Partial<Row>;
  isOpen: boolean;
  onClose: (boolean: boolean, oid?: number) => void;
}) => {
  const school = useAtomValue(schoolInfo);
  const [searchParams] = useSearchParams();
  const date = searchParams.get('date'); // string | null

  const { data: getUsageStatusStudentHospitalTransferOid } =
    useGetUsageStatusStudentHospitalTransferOid(
      data?.hospitalTransferOid ?? null,
    );
  const { mutate: postUsageStatusStudentHospitalTransfer } =
    usePostUsageStatusStudentHospitalTransfer();
  const { register, watch, setValue, handleSubmit, reset } =
    useForm<PostUsageStatusStudentHospitalTransferApiForm>();

  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getUsageStatusStudentHospitalTransferOidExcelApi',
    name: '학생_병원이송_현황_목록',
    depth: 2,
  });

  const { data: getWorker } = useGetWorker({
    ...defaultGetWorkerApiForm,
    schoolOid: !data?.hospitalTransferOid ? Number(school?.oid) : null,
  });

  useEffect(() => {
    if (!data) return;
    reset({
      ...defaultPostUsageStatusStudentHospitalTransferApiForm,
      ...getUsageStatusStudentHospitalTransferOid,
      oid: data?.hospitalTransferOid,
      diaryLogOid: data?.diaryLogOid,
      date: date ? String(date) : '',
      gradeClass: data?.grade + '-' + data?.className,
      studentName: data?.name,
      gender:
        data?.gender === 'M' ? '남성' : data?.gender === 'F' ? '여성' : '',
    });
  }, [data]);

  useEffect(() => {
    if (!getWorker) return;
    const currentWorker = getWorker.find(
      (worker: GetWorkerForm) =>
        worker.department === data?.grade + '-' + data?.className,
    );
    setValue('teacher', currentWorker ? currentWorker.name : '');
  }, [getWorker]);

  useEffect(() => {
    if (!getUsageStatusStudentHospitalTransferOid) return;
    reset({
      ...defaultPostUsageStatusStudentHospitalTransferApiForm,
      ...getUsageStatusStudentHospitalTransferOid,
      oid: getUsageStatusStudentHospitalTransferOid?.oid,
      diaryLogOid: getUsageStatusStudentHospitalTransferOid?.diaryLogOid,
      date: dayjs(getUsageStatusStudentHospitalTransferOid?.date).format(
        'YYYY-MM-DD',
      ),
      gradeClass: getUsageStatusStudentHospitalTransferOid?.gradeClass,
      studentName: getUsageStatusStudentHospitalTransferOid?.studentName,
      gender: getUsageStatusStudentHospitalTransferOid?.gender,
    });
  }, [getUsageStatusStudentHospitalTransferOid]);

  const onSubmit = (
    formData: PostUsageStatusStudentHospitalTransferApiForm,
  ) => {
    postUsageStatusStudentHospitalTransfer(
      { ...formData, date: String(date) },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            onClose(true, res?.data?.result?.oid);
            // excelDownload(res?.data?.result?.oid, {
            //   onSuccess: (res) => {
            //     if (res?.status === 200) {
            //       onClose(true, res?.data?.result?.oid);
            //     }
            //   },
            // });
          }
        },
      },
    );
  };

  return (
    <>
      <ReusableModal
        isOpen={isOpen}
        onClose={() => onClose(false)}
        width='900px'
      >
        <ModalHeader
          title='응급 환자 이송 및 사고 기록 상세보기'
          onClose={() => onClose(false)}
        />

        <div className='modal_body'>
          <div className='my_table_wrap'>
            <table className='my_table pd-0 f-222'>
              <colgroup></colgroup>
              <thead>
                <tr className='h-50px'>
                  <th>학년반</th>
                  <th>학생명</th>
                  <th>성별</th>
                  <th>보호자 전화번호</th>
                  <th>담임 교사</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input
                      className='my_input h-35px'
                      {...register('gradeClass')}
                    />
                  </td>
                  <td>
                    <input
                      className='my_input h-35px'
                      {...register('studentName')}
                    />
                  </td>
                  <td>
                    <input
                      className='my_input h-35px'
                      {...register('gender')}
                    />
                  </td>
                  <td>
                    <input
                      className='my_input h-35px'
                      {...register('guardianTel')}
                    />
                  </td>
                  <td>
                    <input
                      className='my_input h-35px'
                      {...register('teacher')}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className='my_table_wrap'>
            <table className='my_table basic_table col_table2 pd-0 f-222'>
              <colgroup>
                <col style={{ width: '50px' }} />
                <col style={{ width: '90px' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '260px' }} />
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <thead></thead>
              <tbody>
                <tr>
                  <th colSpan={2}>주증상</th>
                  <td colSpan={2}>
                    <input
                      className='my_input h-35px'
                      {...register('symptom')}
                    />
                  </td>
                  <th colSpan={2}>인체해부도</th>
                </tr>
                <tr>
                  <th rowSpan={6}>
                    환자
                    <br />
                    상태
                  </th>
                  <th>근골격계</th>
                  <td colSpan={2} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op1'
                          checked={watch('muscul1Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('muscul1Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />

                        <label htmlFor='op1' className='login_label'>
                          부종
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op2'
                          checked={watch('muscul2Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('muscul2Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op2' className='login_label'>
                          통증
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op3'
                          checked={watch('muscul3Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('muscul3Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op3' className='login_label'>
                          열상
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op4'
                          checked={watch('muscul4Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('muscul4Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op4' className='login_label'>
                          자상
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op5'
                          checked={watch('muscul5Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('muscul5Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op5' className='login_label'>
                          멍
                        </label>
                      </div>
                    </div>
                    <div className='checkbox_group mt-10px'>
                      <input
                        type='checkbox'
                        className='my_checkbox'
                        id='op6'
                        checked={watch('muscul6Yn') === 'Y'}
                        onChange={(e) => {
                          setValue('muscul6Yn', e.target.checked ? 'Y' : 'N');
                          if (!e.target.checked) {
                            setValue('muscul6Content', '');
                          }
                        }}
                      />
                      <label htmlFor='op6' className='login_label '>
                        기타:
                      </label>
                      <input
                        className='my_input h-35px w-200px'
                        {...register('muscul6Content')}
                        disabled={watch('muscul6Yn') !== 'Y'}
                      />
                    </div>
                  </td>
                  <td rowSpan={5} colSpan={2} className='t-center'>
                    <div className='table_body_img'>
                      <img
                        alt='인체해부도 이미지'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/modal_table_img.png`}
                        className=''
                      />
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>순환기계</th>
                  <td colSpan={2} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op7'
                          checked={watch('circul1Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('circul1Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op7' className='login_label'>
                          흉통
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op8'
                          checked={watch('circul2Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('circul2Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op8' className='login_label'>
                          부정맥
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op9'
                          checked={watch('circul3Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('circul3Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op9' className='login_label'>
                          심계항진
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op10'
                          checked={watch('circul4Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('circul4Yn', e.target.checked ? 'Y' : 'N');
                            if (!e.target.checked) {
                              setValue('circul4Content', '');
                            }
                          }}
                        />
                        <label htmlFor='op10' className='login_label'>
                          기타:
                        </label>
                        <input
                          className='my_input h-35px w-80px'
                          {...register('circul4Content')}
                          disabled={watch('circul4Yn') !== 'Y'}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>호흡기계</th>
                  <td colSpan={2} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op11'
                          checked={watch('breath1Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('breath1Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op11' className='login_label'>
                          호흡곤란
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op12'
                          checked={watch('breath2Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('breath2Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op12' className='login_label'>
                          청색증
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op13'
                          checked={watch('breath3Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('breath3Yn', e.target.checked ? 'Y' : 'N');
                            if (!e.target.checked) {
                              setValue('breath3Content', '');
                            }
                          }}
                        />
                        <label htmlFor='op13' className='login_label'>
                          기타:
                        </label>
                        <input
                          className='my_input h-35px w-120px'
                          {...register('breath3Content')}
                          disabled={watch('breath3Yn') !== 'Y'}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>신경계</th>
                  <td colSpan={2} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op14'
                          checked={watch('neural1Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('neural1Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op14' className='login_label'>
                          시력장애({' '}
                          <input
                            className='my_input h-35px w-80px'
                            {...register('neural1Content')}
                          />{' '}
                          )
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op15'
                          checked={watch('neural2Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('neural2Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op15' className='login_label'>
                          청력장애({' '}
                          <input
                            className='my_input h-35px w-80px'
                            {...register('neural2Content')}
                          />{' '}
                          )
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op16'
                          checked={watch('neural3Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('neural3Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op16' className='login_label'>
                          마비(부위:{' '}
                          <input
                            className='my_input h-35px w-80px'
                            {...register('neural3Content')}
                          />{' '}
                          )
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op17'
                          checked={watch('neural4Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('neural4Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op17' className='login_label'>
                          경련
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>소화기계</th>
                  <td colSpan={2} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op18'
                          checked={watch('digest1Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('digest1Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op18' className='login_label'>
                          오심
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op19'
                          checked={watch('digest2Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('digest2Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op19' className='login_label'>
                          구토
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op20'
                          checked={watch('digest3Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('digest3Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op20' className='login_label'>
                          토혈
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op21'
                          checked={watch('digest4Yn') === 'Y'}
                          onChange={(e) => {
                            setValue('digest4Yn', e.target.checked ? 'Y' : 'N');
                          }}
                        />
                        <label htmlFor='op21' className='login_label'>
                          복부통증
                        </label>
                      </div>
                    </div>
                    <div className='checkbox_group mt-10px'>
                      <input
                        type='checkbox'
                        className='my_checkbox'
                        id='op22'
                        checked={watch('digest5Yn') === 'Y'}
                        onChange={(e) => {
                          setValue('digest5Yn', e.target.checked ? 'Y' : 'N');
                          if (!e.target.checked) {
                            setValue('digest5Content', '');
                          }
                        }}
                      />
                      <label htmlFor='op22' className='login_label'>
                        기타:
                      </label>
                      <input
                        className='my_input h-35px w-200px'
                        {...register('digest5Content')}
                        disabled={watch('digest5Yn') !== 'Y'}
                      />
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>의식상태</th>
                  <td colSpan={2} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op23'
                          checked={watch('conscious1Yn') === 'Y'}
                          onChange={(e) => {
                            setValue(
                              'conscious1Yn',
                              e.target.checked ? 'Y' : 'N',
                            );
                          }}
                        />
                        <label htmlFor='op23' className='login_label'>
                          정상(A)
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op24'
                          checked={watch('conscious2Yn') === 'Y'}
                          onChange={(e) => {
                            setValue(
                              'conscious2Yn',
                              e.target.checked ? 'Y' : 'N',
                            );
                          }}
                        />
                        <label htmlFor='op24' className='login_label'>
                          언어반응(V)
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op25'
                          checked={watch('conscious3Yn') === 'Y'}
                          onChange={(e) => {
                            setValue(
                              'conscious3Yn',
                              e.target.checked ? 'Y' : 'N',
                            );
                          }}
                        />
                        <label htmlFor='op25' className='login_label'>
                          통증반응(P)
                        </label>
                      </div>
                    </div>
                    <div className='checkbox_group mt-10px'>
                      <input
                        type='checkbox'
                        className='my_checkbox'
                        id='op26'
                        checked={watch('conscious4Yn') === 'Y'}
                        onChange={(e) => {
                          setValue(
                            'conscious4Yn',
                            e.target.checked ? 'Y' : 'N',
                          );
                        }}
                      />
                      <label htmlFor='op26' className='login_label'>
                        반응없음(U)
                      </label>
                    </div>
                  </td>
                  <th colSpan={2}>활력 징후</th>
                </tr>
                <tr>
                  <th colSpan={2} rowSpan={8}>
                    발생 장소 및 시간
                  </th>
                  <th rowSpan={3}>발생 장소</th>
                  <td rowSpan={3}>
                    <textarea
                      className='my_textarea h-100'
                      {...register('occurPlace')}
                    />
                  </td>
                  <th>측정 시간</th>
                  <td className='flex-center'>
                    {/* <div className='flex-center mr-5px'>
                      <input
                        className='my_input h-35px w-65px mr-2px'
                        {...register('vsCheckTime')}
                      />
                      시
                    </div>
                    <div className='flex-center'>
                      <input
                        className='my_input h-35px w-65px mr-2px'
                        {...register('vsCheckTime')}
                      />
                      분
                    </div> */}
                    <input
                      className='my_input h-35px w-150px'
                      type='time'
                      {...register('vsCheckTime')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>혈압</th>
                  <td className='flex-center'>
                    <input
                      className='my_input h-35px'
                      {...register('vsBloodPressure')}
                    />
                    <span>/ mmHg</span>
                  </td>
                </tr>
                <tr>
                  <th>맥박</th>
                  <td className='flex-center'>
                    <input
                      className='my_input h-35px'
                      {...register('vsPulse')}
                    />
                    / min
                  </td>
                </tr>
                <tr>
                  <th rowSpan={2}>최초 목격자</th>
                  <td rowSpan={2}>
                    <textarea
                      className='my_textarea h-100'
                      {...register('occurFirstWitness')}
                    />
                  </td>
                  <th>호흡</th>
                  <td className='flex-center'>
                    <input
                      className='my_input h-35px'
                      {...register('vsBreath')}
                    />
                    / min
                  </td>
                </tr>
                <tr>
                  <th>체온</th>
                  <td className='flex-center'>
                    <input
                      className='my_input h-35px'
                      {...register('vsBodyTemperature')}
                    />
                    ℃
                  </td>
                </tr>
                <tr></tr>
                <tr>
                  <th>최초 발견 시간</th>
                  <td>
                    {/* <div className='radio_wrap'>
                      <div className='radio_group'>
                        <input type='radio' id='op27' name='options1' />
                        <label htmlFor='op27'>AM</label>
                      </div>
                      <div className='radio_group'>
                        <input type='radio' id='op28' name='options1' />
                        <label htmlFor='op28'>PM</label>
                      </div>
                    </div> */}
                    {/* <div className='flex_row mt-10px'>
                      <div className='input_date_group'>
                        <span className='date_icon' />
                        <SingleDatepicker
                          className='my_input w-150px h-44px custom-input-form'
                          placeholder='날짜 선택'
                        />
                        <TimePicker
                          value={watch('vsCheckTime')}
                          onChange={(value) => setValue('vsCheckTime', value)}
                        />
                      </div>
                    </div> */}
                    <input
                      className='my_input h-35px w-150px'
                      type='time'
                      {...register('occurFirstFoundTime')}
                    />
                  </td>
                  <th>S p 0 2</th>
                  <td className='flex-center'>
                    {' '}
                    <input
                      className='my_input h-35px'
                      {...register('vsSp02')}
                    />
                    %
                  </td>
                </tr>
                <tr>
                  <th>보건 교사 확인 시간</th>
                  <td>
                    <input
                      type='time'
                      className='my_input h-35px w-150px'
                      {...register('occurTeacherTime')}
                    />
                  </td>
                  <th>기타</th>
                  <td>
                    <input className='my_input h-35px' {...register('vsEtc')} />
                  </td>
                </tr>
                <tr className='line'>
                  <th colSpan={2}>사고 개요</th>
                  <td colSpan={4}>
                    <input
                      className='my_input h-35px'
                      {...register('accidentOverview')}
                    />
                  </td>
                </tr>
                <tr className='line'>
                  <th rowSpan={2} colSpan={2}>
                    환자 상태 및<br />
                    응급 처치 내용
                  </th>
                  <th>시간</th>
                  <th colSpan={3}>환자 상태 및 응급 처치 내용</th>
                </tr>
                <tr>
                  <td colSpan={1}>
                    <input
                      className='my_input h-35px '
                      type='time'
                      {...register('treatTime')}
                    />
                  </td>
                  <td colSpan={3}>
                    <input
                      className='my_input h-35px'
                      {...register('treatContent')}
                    />
                  </td>
                </tr>
                <tr className='line'>
                  <th colSpan={2} rowSpan={4}>
                    이송 시간
                    <br />및<br />
                    이송방법
                  </th>
                  <th>이송 시간</th>
                  <td colSpan={3}>
                    {/* <span className='space'></span>시
                    <span className='space'></span>분 */}
                    <input
                      className='my_input h-35px w-150px'
                      type='time'
                      {...register('transferTime')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>이송 차량</th>
                  <td colSpan={3} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op29'
                          checked={watch('transferCar1Yn') === 'Y'}
                          onChange={(e) => {
                            setValue(
                              'transferCar1Yn',
                              e.target.checked ? 'Y' : 'N',
                            );
                          }}
                        />
                        <label htmlFor='op29' className='login_label'>
                          구급차
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op30'
                          checked={watch('transferCar2Yn') === 'Y'}
                          onChange={(e) => {
                            setValue(
                              'transferCar2Yn',
                              e.target.checked ? 'Y' : 'N',
                            );
                          }}
                        />
                        <label htmlFor='op30' className='login_label'>
                          일반차량
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op31'
                          checked={watch('transferCar3Yn') === 'Y'}
                          onChange={(e) => {
                            setValue(
                              'transferCar3Yn',
                              e.target.checked ? 'Y' : 'N',
                            );
                            if (!e.target.checked) {
                              setValue('transferCar3Content', '');
                            }
                          }}
                        />
                        <label htmlFor='op31' className='login_label'>
                          기타:
                        </label>
                        <input
                          className='my_input h-35px w-250px'
                          {...register('transferCar3Content')}
                          disabled={watch('transferCar3Yn') !== 'Y'}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>이송자</th>
                  <td colSpan={3} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op32'
                          checked={watch('transferPerson1Yn') === 'Y'}
                          onChange={(e) => {
                            setValue(
                              'transferPerson1Yn',
                              e.target.checked ? 'Y' : 'N',
                            );
                          }}
                        />
                        <label htmlFor='op32' className='login_label'>
                          119대원
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op33'
                          checked={watch('transferPerson2Yn') === 'Y'}
                          onChange={(e) => {
                            setValue(
                              'transferPerson2Yn',
                              e.target.checked ? 'Y' : 'N',
                            );
                          }}
                        />
                        <label htmlFor='op33' className='login_label'>
                          보건교사
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op34'
                          checked={watch('transferPerson3Yn') === 'Y'}
                          onChange={(e) => {
                            setValue(
                              'transferPerson3Yn',
                              e.target.checked ? 'Y' : 'N',
                            );
                          }}
                        />
                        <label htmlFor='op34' className='login_label'>
                          담임
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op35'
                          checked={watch('transferPerson4Yn') === 'Y'}
                          onChange={(e) => {
                            setValue(
                              'transferPerson4Yn',
                              e.target.checked ? 'Y' : 'N',
                            );
                          }}
                        />
                        <label htmlFor='op35' className='login_label'>
                          보호자
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op36'
                          checked={watch('transferPerson5Yn') === 'Y'}
                          onChange={(e) => {
                            setValue(
                              'transferPerson5Yn',
                              e.target.checked ? 'Y' : 'N',
                            );
                            if (!e.target.checked) {
                              setValue('transferPerson5Content', '');
                            }
                          }}
                        />
                        <label htmlFor='op36' className='login_label'>
                          기타:
                        </label>
                        <input
                          className='my_input h-35px w-160px'
                          {...register('transferPerson5Content')}
                          disabled={watch('transferPerson5Yn') !== 'Y'}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>이송 병원</th>
                  <td colSpan={3} className='pe-14px'>
                    <input
                      className='my_input h-35px'
                      {...register('transferHospital')}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className='write_tip_sec'>
            <span>
              {'<'}기록요령{'>'}
            </span>
            <p>
              안전사고 발생 시 환자상태, 사고현황, 응급처치 내용 및 이송상황에
              대하여 육하원칙에 의거 기록함
              <br />
              (사건개요는 담임교사 또는 사고당시 임장교사가 작성)
              <br />
              ①사건의 시간과 장소 ②관련된 행동 ③관계자 등의 확인 ④신체부분의
              상해 ⑤응급처치 상황
              <br />
              ⑥어떤 일이 발생했는지에 대한 상세한 기술 ⑦의학적 진단 ⑧회복된 날짜
            </p>
          </div>

          <TotalBtn
            className='mt-20px'
            onClick={handleSubmit(onSubmit)}
            btnText='확인'
          />
        </div>
      </ReusableModal>
    </>
  );
};

export default EmergencyDetailModal;
