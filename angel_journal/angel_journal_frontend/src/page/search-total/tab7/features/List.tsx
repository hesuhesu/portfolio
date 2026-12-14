import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { schoolInfo } from '../../../../common/state';
import { useGetAdminMedicalSurvey } from '../../../../hooks/admin-medical-survey/useGetAdminMedicalSurvey';
import { GetStatisticsWaitSearchForm } from '../../../../interface/statistics';
import QuestionnairePopup from '../popups/QuestionnairePopup';
import { useDeleteStatisticsWait } from '../../../../hooks/statistics/useDeleteStatisticsWait';
import { useModal } from '../../../../common/hooks/useModal';

const List = ({
  getStatisticsWaitSearch,
}: {
  getStatisticsWaitSearch: GetStatisticsWaitSearchForm[];
}) => {
  const school = useAtomValue(schoolInfo);

  const { handleModal } = useModal();

  const [selectedOids, setSelectedOids] = useState<number[]>([]); // 선택된 oid 저장
  const [questionnaire, setQuestionnaire] =
    useState<GetStatisticsWaitSearchForm | null>(null);
  const { data: getAdminMedicalSurveyForm } = useGetAdminMedicalSurvey(
    Number(school?.oid),
    Number(questionnaire?.oid),
  );
  const { mutate: deleteStatisticsWait } = useDeleteStatisticsWait();

  /** ✔ 개별 체크박스 토글 */
  const toggleCheckbox = (oid: number) => {
    setSelectedOids(
      (prev) =>
        prev.includes(oid)
          ? prev.filter((id) => id !== oid) // 해제
          : [...prev, oid], // 추가
    );
  };

  /** ✔ 전체 선택 / 전체 해제 */
  const toggleAll = () => {
    if (selectedOids.length === getStatisticsWaitSearch?.length) {
      setSelectedOids([]);
    } else {
      setSelectedOids(getStatisticsWaitSearch?.map((item) => item.oid) ?? []);
    }
  };

  /** ✔ 전체 선택 여부 */
  const isAllChecked =
    getStatisticsWaitSearch?.length > 0 &&
    selectedOids.length === getStatisticsWaitSearch?.length;

  /** 선택 삭제 */
  const handleDelete = () => {
    if (selectedOids.length === 0) {
      handleModal({
        isOpen: true,
        title: '선택 삭제',
        contents: '삭제할 대기자 명단을 선택해주세요.',
        type: 'alert',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '선택 삭제',
      contents: '선택한 대기자 명단을 삭제하시겠습니까?',
      type: 'select',
      callback: () => {
        deleteStatisticsWait(selectedOids);
        setSelectedOids([]);
      },
    });
  };

  return (
    <>
      {questionnaire && (
        <QuestionnairePopup
          getAdminMedicalSurveyForm={getAdminMedicalSurveyForm}
          basicData={questionnaire}
          onClose={() => setQuestionnaire(null)}
        />
      )}
      <section className='page_contents_wrap'>
        <h3 className='title mb-25px'>
          대기자 전체 목록
          <div className='result_count'>
            <span className='point'>
              {getStatisticsWaitSearch?.length ?? 0}
            </span>
            건
          </div>
        </h3>
        <div className='my_table_wrap drug_table2 mb-25px'>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '110px' }} />
              <col />
              <col />
              <col />
              <col />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    checked={isAllChecked}
                    onChange={toggleAll}
                  />
                </th>
                <th>No.</th>
                <th>일시</th>
                <th>학년/반</th>
                <th>번호</th>
                <th>이름/성별</th>
                <th>문진표</th>
                <th>진행상태</th>
              </tr>
            </thead>
            <tbody>
              {getStatisticsWaitSearch?.length > 0 ? (
                getStatisticsWaitSearch?.map((item, index) => (
                  <tr>
                    <td>
                      <input
                        type='checkbox'
                        className='my_checkbox'
                        checked={selectedOids.includes(item.oid)}
                        onChange={() => toggleCheckbox(item.oid)}
                      />
                    </td>
                    <td>{index + 1}</td>
                    <td>
                      <b>
                        {item.일시
                          ? dayjs(item.일시).format('YYYY.MM.DD')
                          : '-'}
                      </b>{' '}
                      {item.일시 ? dayjs(item.일시).format('HH:mm') : '-'}
                    </td>
                    <td>{item.학년반 ? item.학년반 : '-'}</td>
                    <td>{item.번호 ? item.번호 : '-'}</td>
                    <td>
                      <div className='flex_center'>
                        {item.특수 === 'Y' && item.요보호 === 'N' ? (
                          <span className='mark1' />
                        ) : item.요보호 === 'Y' && item.특수 === 'N' ? (
                          <span className='mark2' />
                        ) : item.요보호 === 'Y' && item.특수 === 'Y' ? (
                          <span className='mark3' />
                        ) : (
                          ''
                        )}
                        {item.이름}/
                        {item.성별 === 'M'
                          ? '남성'
                          : item.성별 === 'F'
                            ? '여성'
                            : '-'}
                      </div>
                    </td>
                    <td>
                      <TotalBtn
                        btnText='문진표 상세보기'
                        className='color3 w-123px h-32px m-auto f-500'
                        onClick={() => setQuestionnaire(item)}
                      />
                    </td>
                    <td>{item.진행상태 ? item.진행상태 : '-'}</td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={8} />
              )}
            </tbody>
          </table>
        </div>

        <div className='flex_row_center'>
          <TotalBtn
            btnText='선택 삭제'
            className='line w-95px h-46px'
            onClick={handleDelete}
          />
        </div>
      </section>
    </>
  );
};

export default List;
