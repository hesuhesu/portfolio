import { useEffect, useState } from 'react';
import DraggableWrapper from '../../../../common/wrapper/DraggableWrapper';
import { Row } from '../features/Right/TabContainer';
import { schoolInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import {
  defaultGetSchoolSchoolOidStudentApiForm,
  defaultGetSchoolSchoolOidWorkerApiForm,
  GetSchoolSchoolOidStudentApiForm,
  GetSchoolSchoolOidStudentForm,
  GetSchoolSchoolOidWorkerApiForm,
  GetSchoolSchoolOidWorkerForm,
} from '../../../../interface/school';
import { useGetSchoolSchoolOidStudent } from '../../../../hooks/school/useGetSchoolSchoolOidStudent';
import { useGetSchoolSchoolOidWorker } from '../../../../hooks/school/useGetSchoolSchoolOidWorker';
import {
  defaultGetExternalPersonApiForm,
  GetExternalPersonApiForm,
  GetExternalPersonForm,
} from '../../../../interface/external-person';
import { useGetExternalPerson } from '../../../../hooks/external-person/useGetExternalPerson';
import { ellipsisName } from '../../../../common/utils/ellipsisName';
import { setY } from '../../../../common/utils/setY';

const Select2 = ({
  onClose,
  position,
  data,
  onSelect,
  schoolSub,
  date,
  selectRow,
  setRows,
}: {
  onClose: () => void;
  position: { x: number; y: number };
  data: Partial<Row>;
  onSelect: (
    rowOid: number,
    value: Partial<Row>,
    selectNumber: number,
    pos: { x: number; y: number },
  ) => void;
  schoolSub: string;
  date: string;
  selectRow: number | null;
  setRows: (fun: any) => void;
}) => {
  const school = useAtomValue(schoolInfo);

  const [keyword, setKeyword] = useState<string>('');
  const [searchResults, setSearchResults] = useState<string>('');
  const [pos, setPos] = useState<{ x: number; y: number }>({
    x: position.x,
    y: setY(position.y, 345),
  });

  // 학생 데이터
  const [studentSearchParams, setStudentSearchParams] =
    useState<GetSchoolSchoolOidStudentApiForm>({
      ...defaultGetSchoolSchoolOidStudentApiForm,
      schoolSub: schoolSub,
      year: date,
    });
  // 교직원 데이터
  const [workerSearchParams, setWorkerSearchParams] =
    useState<GetSchoolSchoolOidWorkerApiForm>({
      ...defaultGetSchoolSchoolOidWorkerApiForm,
      year: date,
    });
  const [externalSearchParams, setExternalSearchParams] =
    useState<GetExternalPersonApiForm>({
      ...defaultGetExternalPersonApiForm,
    });

  const { data: getSchoolSchoolOidStudent } =
    useGetSchoolSchoolOidStudent(studentSearchParams);
  const { data: getSchoolSchoolOidWorker } =
    useGetSchoolSchoolOidWorker(workerSearchParams);
  const { data: getExternalPerson } =
    useGetExternalPerson(externalSearchParams);

  useEffect(() => {
    if (school) {
      setStudentSearchParams((prev) => ({
        ...prev,
        schoolOid: school.oid,
        schoolType: school.type,
        schoolSub: schoolSub,
      }));
      setWorkerSearchParams((prev) => ({
        ...prev,
        schoolOid: school.oid,
      }));
      if (data?.flag === 'ES' || data?.flag === 'EP') {
        setExternalSearchParams((prev) => ({
          ...prev,
          schoolOid: school.oid,
          schoolSub: schoolSub,
          type: String(data?.flag),
        }));
      }
    }
  }, [school]);

  useEffect(() => {
    if (data) {
      // 학생일 때
      if (data?.flag === 'S') {
        setStudentSearchParams((prev) => ({
          ...prev,
          grade: data?.grade ?? '',
          className: data?.className ?? '',
        }));
      }
      // 교직원일 때
      else if (data?.flag === 'W')
        setWorkerSearchParams((prev) => ({
          ...prev,
          category: data?.category ?? '',
        }));
    }
  }, [data]);

  const handleClickStudent = (item: GetSchoolSchoolOidStudentForm) => {
    if (data?.mid !== undefined) {
      onSelect(
        data?.mid,
        {
          name: item.name,
          gender: item.gender,
          patientOid: item.oid,
          specialYn: item.specialYn,
          tocareYn: item.tocareYn,
          stdNo: item.stdNo,
        },
        2,
        { x: position.x, y: position.y },
      );
    }
    onClose();
  };

  const handleClickWorker = (item: GetSchoolSchoolOidWorkerForm) => {
    if (data?.mid !== undefined) {
      onSelect(
        data?.mid,
        {
          name: item.name,
          gender: item.gender,
          patientOid: item.oid,
          specialYn: 'N',
          tocareYn: item.tocareYn,
        },
        2,
        { x: position.x, y: position.y },
      );
    }
    onClose();
  };

  const handleClickExternal = (item: GetExternalPersonForm) => {
    if (data?.mid !== undefined) {
      onSelect(
        data?.mid,
        {
          name: item.name,
          gender: item.gender,
          patientOid: item.oid,
          specialYn: item.specialYn,
          tocareYn: item.tocareYn,
        },
        2,
        { x: position.x, y: position.y },
      );
    }
    onClose();
  };

  return (
    <DraggableWrapper
      position={pos}
      onPositionChange={setPos}
      style={{ width: 'auto' }}
      cancel='input, button' // ✅ input, button 클릭 시 드래그 안됨
    >
      <div className='popup_wrap ver3 fade-in-1 w-fit name_popup'>
        <header className='popup_header'>
          {/* <div className='input_btn_group popup_input_group pr-60px mt-20px'>
            <input
              type='text'
              className='my_input w-155px'
              placeholder='이름을 입력해주세요.'
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setSearchResults(keyword); // 엔터 눌렀을 때 검색
                }
              }}
            />
            <button
              className='input_btn color2'
              onClick={() => setSearchResults(keyword)}
            >
              검색
            </button>
          </div> */}

          <button
            className='popup_closed'
            onClick={() => {
              // 학년/반 만 선택하고 닫을 경우, 선택했던 학년/반 정보 제거
              // setRows((prev: Row[]) => {
              //   return prev.map((row, idx) => ({
              //     ...row,
              //     grade: !row.name && idx + 1 === selectRow ? '' : row.grade,
              //     className:
              //       !row.name && idx + 1 === selectRow ? '' : row.className,
              //     flag: !row.name && idx + 1 === selectRow ? '' : row.flag,
              //   }));
              // });
              setRows((prev: Row[]) => {
                return prev.map((row) => {
                  // mid 가 일치하고, name 이 없는 경우만 초기화
                  if (row.mid === data?.mid && !data?.diaryLogOid) {
                    return {
                      ...row,
                      grade: '',
                      className: '',
                      flag: '',
                      category: '',
                    };
                  }

                  return row;
                });
              });
              onClose();
            }}
          >
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon2.svg`}
              className=''
            />
          </button>
        </header>
        <main className='popup_body'>
          <div className='popup-scroll-container'>
            <div className='grid-container'>
              {/** css 에 active 추가  */}
              {data?.flag === 'S' &&
                getSchoolSchoolOidStudent?.length > 0 &&
                getSchoolSchoolOidStudent?.map(
                  (item: GetSchoolSchoolOidStudentForm) => {
                    if (searchResults === '') {
                    } else if (!item?.name?.includes(searchResults))
                      return null;
                    return (
                      <button
                        className='item p-5px'
                        onClick={() => handleClickStudent(item)}
                        title={
                          item.name?.length > 3
                            ? `이름 : ${item.name} 건강메모 : ${item.healthMemo ? item.healthMemo : '없음'}, 주의사항 : ${item.caution ? item.caution : '없음'}`
                            : undefined
                        }
                      >
                        <div
                          className={
                            item.specialYn === 'Y' && item.tocareYn === 'N'
                              ? 'mark1'
                              : item.specialYn === 'N' && item.tocareYn === 'Y'
                                ? 'mark2'
                                : item.specialYn === 'Y' &&
                                    item.tocareYn === 'Y'
                                  ? 'mark3'
                                  : ''
                          }
                        >
                          {item.stdNo}. {ellipsisName(item.name)}/
                          {item.gender === 'M'
                            ? '남'
                            : item.gender === 'F'
                              ? '여'
                              : '기타'}
                        </div>
                      </button>
                    );
                  },
                )}
              {data?.flag === 'W' &&
                getSchoolSchoolOidWorker?.length > 0 &&
                getSchoolSchoolOidWorker?.map(
                  (item: GetSchoolSchoolOidWorkerForm) => (
                    <>
                      <button
                        className='item p-5px'
                        onClick={(e) => handleClickWorker(item)}
                      >
                        <div className={item.tocareYn === 'Y' ? 'mark2' : ''}>
                          {ellipsisName(item.name)}/
                          {item.gender === 'M' ? '남' : '여'}
                        </div>
                      </button>
                    </>
                  ),
                )}
              {(data?.flag === 'ES' || data?.flag === 'EP') &&
                getExternalPerson?.length > 0 &&
                getExternalPerson?.map((item: GetExternalPersonForm) => (
                  <>
                    <button
                      className='item p-5px'
                      onClick={(e) => handleClickExternal(item)}
                    >
                      <div
                        className={
                          item.specialYn === 'Y' && item.tocareYn === 'N'
                            ? 'mark1'
                            : item.specialYn === 'N' && item.tocareYn === 'Y'
                              ? 'mark2'
                              : item.specialYn === 'Y' && item.tocareYn === 'Y'
                                ? 'mark3'
                                : ''
                        }
                      >
                        {ellipsisName(item.name)}/
                        {item.gender === 'M' ? '남' : '여'}
                      </div>
                    </button>
                  </>
                ))}
            </div>
          </div>
        </main>
      </div>
    </DraggableWrapper>
  );
};

export default Select2;
