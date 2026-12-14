import { Path, useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { usePostUsageStatusStudentHealthConsultation } from '../../../../hooks/usage-status/usePostUsageStatusStudentHealthConsultation';
import {
  defaultPostUsageStatusStudentHealthConsultationApiForm,
  PostUsageStatusStudentHealthConsultationApiForm,
} from '../../../../interface/usage-status';
import { Row } from '../features/Right/TabContainer';
import { useGetUsageStatusStudentHealthConsultationOid } from '../../../../hooks/usage-status/useGetUsageStatusStudentHealthConsultationOid';
import { useEffect, useState } from 'react';
import { useGetUsageStatusStudentHealthConsultationLast } from '../../../../hooks/usage-status/useGetUsageStatusStudentHealthConsultationLast';

// 건강관리 및 상담카드 상세보기 모달
const HealthManagementDetailCardModal = ({
  isOpen,
  onClose,
  data,
}: {
  data: Partial<Row>;
  isOpen: boolean;
  onClose: (boolean: boolean, oid?: number) => void;
}) => {
  const [rowCount, setRowCount] = useState<number>(10); // 기본 10
  const [addRowCount, setAddRowCount] = useState<number>(1);

  const { mutate: postUsageStatusStudentHealthConsultation } =
    usePostUsageStatusStudentHealthConsultation();
  const { data: getUsageStatusStudentHealthConsultationOid } =
    useGetUsageStatusStudentHealthConsultationOid(
      data?.healthConsultationCardOid ?? null,
      false,
    );
  const { data: getUsageStatusStudentHealthConsultationLast } =
    useGetUsageStatusStudentHealthConsultationLast(
      !data?.healthConsultationCardOid ? (data?.diaryLogOid ?? null) : null,
    );

  const { register, handleSubmit, watch, setValue, reset } =
    useForm<PostUsageStatusStudentHealthConsultationApiForm>({
      defaultValues: {
        ...defaultPostUsageStatusStudentHealthConsultationApiForm,
        ...getUsageStatusStudentHealthConsultationOid,
        diaryLogOid: data?.diaryLogOid,
        studentName: data?.name,
        gradeClass: data?.grade + '-' + data?.className,
        gender: data?.gender === 'M' ? '남' : data?.gender === 'F' ? '여' : '',
        studentNumber: data?.stdNo,
        healthMemo: data?.healthMemo ?? '',
        caution: data?.caution ?? '',
      },
    });
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getUsageStatusStudentHealthConsultationOidExcelApi',
    name: '학생_건강상담_현황_목록',
    depth: 2,
  });

  useEffect(() => {
    if (!isOpen) return;

    const source =
      getUsageStatusStudentHealthConsultationOid ??
      getUsageStatusStudentHealthConsultationLast;

    if (!source && !data) return;

    const lastNumber = getUsageStatusStudentHealthConsultationLast?.number;
    const oidNumber = getUsageStatusStudentHealthConsultationOid?.number;

    // consult 데이터 개수 계산
    const consultCount = source
      ? Object.keys(source).filter(
          (key) => key.startsWith('consult') && key.endsWith('Date'),
        ).length
      : 0;

    const min = 10;
    const initialCount = Math.max(min, consultCount);

    setRowCount(initialCount);

    reset({
      ...defaultPostUsageStatusStudentHealthConsultationApiForm,

      ...(source ?? {}),

      diaryLogOid: source?.diaryLogOid ?? data?.diaryLogOid,
      studentName: source?.studentName ?? data?.name,
      gradeClass:
        source?.gradeClass ??
        (data?.grade && data?.className
          ? data.grade + '-' + data.className
          : ''),
      gender:
        source?.gender ??
        (data?.gender === 'M' ? '남' : data?.gender === 'F' ? '여' : ''),
      number: lastNumber != null ? lastNumber + 1 : (oidNumber ?? 1),
      studentNumber: data?.stdNo,
      healthMemo: data?.healthMemo ?? '',
      caution: data?.caution ?? '',
    });
  }, [
    isOpen,
    data,
    getUsageStatusStudentHealthConsultationOid,
    getUsageStatusStudentHealthConsultationLast,
  ]);

  const handleAddRows = (e: React.MouseEvent) => {
    e.preventDefault();
    setRowCount((prev) => prev + addRowCount);
  };

  const handleRowCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);

    if (isNaN(value)) return;
    if (value < 1) return;

    setAddRowCount(value);
  };

  const onSubmit = (
    formData: PostUsageStatusStudentHealthConsultationApiForm,
  ) => {
    postUsageStatusStudentHealthConsultation(formData, {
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
    });
  };

  const sortedIndexes = Array.from({ length: rowCount }, (_, i) => i + 1).sort(
    (a, b) => {
      const dateA = watch(
        `consult${a}Date` as Path<PostUsageStatusStudentHealthConsultationApiForm>,
      );
      const dateB = watch(
        `consult${b}Date` as Path<PostUsageStatusStudentHealthConsultationApiForm>,
      );

      if (!dateA && !dateB) return 0;
      if (!dateA) return 1; // 날짜 없는 건 뒤로
      if (!dateB) return -1;

      return new Date(dateA).getTime() - new Date(dateB).getTime();
    },
  );

  return (
    <>
      <ReusableModal
        isOpen={isOpen}
        onClose={() => onClose(false)}
        width='900px'
      >
        <ModalHeader
          // title='건강관리 및 상담카드 상세보기'
          title={
            <>
              건강관리 및 상담카드 상세보기
              {/*<div className='modal_num'>*/}
              {/*  <div*/}
              {/*    className='ml-30px'*/}
              {/*    style={{*/}
              {/*      display: 'flex',*/}
              {/*      justifyContent: 'center',*/}
              {/*      alignItems: 'center',*/}
              {/*    }}*/}
              {/*  >*/}
              {/*    <span>NO:</span>*/}
              {/*    <input*/}
              {/*      className='my_input ml-10px h-35px'*/}
              {/*      {...register('number')}*/}
              {/*      disabled*/}
              {/*    />*/}
              {/*  </div>*/}
              {/*</div>*/}
            </>
          }
          onClose={() => onClose(false)}
        />

        <div className='modal_body'>
          <div className='my_table_wrap'>
            <table className='my_table basic_table col_table2 pd-0 f-222'>
              <colgroup>
                <col style={{ width: '140px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '140px' }} />
                <col />
                <col style={{ width: '140px' }} />
                <col style={{ width: '100px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>학생명</th>
                  <td>
                    <input
                      className='my_input h-35px'
                      {...register('studentName')}
                    />
                  </td>
                  <th>학년반</th>
                  <td>
                    <input
                      className='my_input h-35px'
                      {...register('gradeClass')}
                    />
                  </td>
                  <th>번호</th>
                  <td>
                    <input
                      className='my_input h-35px'
                      {...register('studentNumber')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>성별</th>
                  <td>
                    <input
                      className='my_input h-35px'
                      {...register('gender')}
                    />
                  </td>
                  <th>비고</th>
                  <td colSpan={3}>
                    <input className='my_input h-35px' {...register('memo')} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className='my_table_wrap'>
            <table className='my_table basic_table col_table2 no_line pd-0 f-222 mb-10px'>
              <colgroup>
                <col style={{ width: '140px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '190px' }} />
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th rowSpan={2}>보호자</th>
                  <th>성명</th>
                  <td>
                    <input
                      className='my_input h-35px'
                      {...register('guardian1Name')}
                    />
                  </td>
                  <th>연락처</th>
                  <td>
                    <input
                      className='my_input h-35px'
                      {...register('guardian1Tel')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>성명</th>
                  <td>
                    <input
                      className='my_input h-35px'
                      {...register('guardian2Name')}
                    />
                  </td>
                  <th>연락처</th>
                  <td>
                    <input
                      className='my_input h-35px'
                      {...register('guardian2Tel')}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className='my_table_wrap'>
            <table className='my_table basic_table col_table2 pd-0 f-222 mb-10px'>
              <colgroup>
                <col style={{ width: '140px' }} />
                <col style={{ width: '140px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>병명</th>
                  <td colSpan={2}>
                    <input
                      className='my_input h-35px'
                      {...register('diseaseName')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>병력</th>
                  <td colSpan={2}>
                    <input
                      className='my_input h-35px'
                      {...register('diseaseHistory')}
                    />
                  </td>
                </tr>
                <tr className='line'>
                  <th rowSpan={2}>치료상태</th>
                  <th>진료 의료기관</th>
                  <td className='pe-14px'>
                    <div className='checkbox_group'>
                      <input type='checkbox' className='my_checkbox' id='op1' />
                      <label htmlFor='op1' className='login_label'>
                        병원명 :
                      </label>
                      <input
                        className='my_input h-35px w-300px'
                        {...register('hospitalName')}
                      />
                    </div>
                    <div className='checkbox_group mt-8px'>
                      <input type='checkbox' className='my_checkbox' id='op2' />
                      <label htmlFor='op2' className='login_label'>
                        해당과 :
                      </label>
                      <input
                        className='my_input h-35px w-300px'
                        {...register('hospitalDepartment')}
                      />
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>치료내용</th>
                  <td>
                    <input
                      className='my_input h-35px'
                      {...register('treatment')}
                    />
                  </td>
                </tr>
                <tr className='line'>
                  <th>현재건강상태</th>
                  <td colSpan={2}>
                    <input
                      className='my_input h-35px'
                      {...register('healthMemo')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>주의사항</th>
                  <td colSpan={2}>
                    <input
                      className='my_input h-35px'
                      {...register('caution')}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className='my_table_wrap' style={{ maxHeight: 'none' }}>
            <table className='my_table basic_table pd-0 f-222'>
              <colgroup>
                <col style={{ width: '23.26%' }} />
                <col style={{ width: '59.30%' }} />
                <col style={{ width: '17.44%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>날짜</th>
                  <th>건강 상담 내용 및 지도사항</th>
                  <th>비고</th>
                </tr>
              </thead>
              <tbody>
                {sortedIndexes.map((item) => (
                  <tr key={item}>
                    <td>
                      <div className='input_date_group'>
                        <span className='date_icon' />
                        <SingleDatepicker
                          className='my_input h-35px'
                          value={
                            (watch(
                              `consult${item}Date` as Path<PostUsageStatusStudentHealthConsultationApiForm>,
                            ) ?? undefined) as string | undefined
                          }
                          onChange={(value) =>
                            setValue(
                              `consult${item}Date` as Path<PostUsageStatusStudentHealthConsultationApiForm>,
                              value,
                            )
                          }
                        />
                      </div>
                    </td>

                    <td>
                      <input
                        className='my_input h-35px'
                        {...register(
                          `consult${item}Content` as Path<PostUsageStatusStudentHealthConsultationApiForm>,
                        )}
                      />
                    </td>

                    <td>
                      <input
                        className='my_input h-35px'
                        {...register(
                          `consult${item}Memo` as Path<PostUsageStatusStudentHealthConsultationApiForm>,
                        )}
                      />
                    </td>
                  </tr>
                ))}

                {/* ⚠️ tbody 안에 div 넣지 말 것 */}
                <tr>
                  <td colSpan={3}>
                    <div className='table_row_add_sec'>
                      <span>
                        하단에
                        <div className='add_btns_wrap'>
                          <button
                            type='button'
                            onClick={() =>
                              setAddRowCount((c) => Math.max(1, c - 1))
                            }
                          >
                            -
                          </button>

                          <input
                            type='text'
                            value={addRowCount}
                            onChange={handleRowCountChange}
                          />

                          <button
                            type='button'
                            onClick={() =>
                              setAddRowCount((c) => Math.min(100, c + 1))
                            }
                          >
                            +
                          </button>
                        </div>
                        개씩 행을 추가합니다.
                      </span>

                      <button
                        type='button'
                        className='color1'
                        onClick={handleAddRows}
                      >
                        + 추가
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <TotalBtn
            btnText='확인'
            className='mt-20px'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </ReusableModal>
    </>
  );
};

export default HealthManagementDetailCardModal;
