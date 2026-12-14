import { useAtomValue } from 'jotai';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { schoolInfo } from '../../../../common/state';
import { schoolTypeMap } from '../../../../common/types';
import { ellipsisName } from '../../../../common/utils/ellipsisName';
import { setY } from '../../../../common/utils/setY';
import { yearChanging } from '../../../../common/utils/yearChanging';
import DraggableWrapper from '../../../../common/wrapper/DraggableWrapper';
import { useGetExternalPerson } from '../../../../hooks/external-person/useGetExternalPerson';
import { useGetSchoolSchoolOidMember } from '../../../../hooks/school/useGetSchoolSchoolOidMember';
import { useGetSchoolSchoolOidWorker } from '../../../../hooks/school/useGetSchoolSchoolOidWorker';
import {
  defaultGetSchoolSchoolOidMemberApiForm,
  GetSchoolSchoolOidAffiliationForm,
  GetSchoolSchoolOidMemberApiForm,
  GetSchoolSchoolOidMemberForm,
} from '../../../../interface/school';
import { Row } from '../features/Right/TabContainer';

const Select1 = ({
  onClose,
  position,
  list,
  data,
  onSelect, // 추가
}: {
  onClose: (mode: number, rowId?: number) => void;
  position: { x: number; y: number };
  list: GetSchoolSchoolOidAffiliationForm[];
  data: Partial<Row>;
  onSelect: (
    rowOid: number,
    value: Partial<Row>,
    selectNumber: number,
    pos: { x: number; y: number },
  ) => void;
}) => {
  const school = useAtomValue(schoolInfo);

  const [pos, setPos] = useState<{ x: number; y: number }>({
    x: position.x,
    y: setY(position.y, 345),
  });
  const [keyword, setKeyword] = useState<string>('');

  const [searchParams, setSearchParams] = useSearchParams();

  const date = searchParams.get('date') ?? '';

  const [memberParams, setMemberParams] =
    useState<GetSchoolSchoolOidMemberApiForm>({
      ...defaultGetSchoolSchoolOidMemberApiForm,
      schoolOid: school?.oid ?? null,
      schoolSub: localStorage.getItem('schoolSub') ?? '',
      year: yearChanging(date),
    });
  const { data: getSchoolSchoolOidMember } = useGetSchoolSchoolOidMember(
    memberParams,
    true,
  );

  const { data: getSchoolSchoolOidWorkerT } = useGetSchoolSchoolOidWorker({
    category: 'T',
    schoolOid: school?.oid ?? null,
    year: yearChanging(date),
  });
  const { data: getSchoolSchoolOidWorkerE } = useGetSchoolSchoolOidWorker({
    category: 'E',
    schoolOid: school?.oid ?? null,
    year: yearChanging(date),
  });

  const { data: getExternalPersonES } = useGetExternalPerson({
    type: 'ES',
    schoolOid: school?.oid ?? null,
    schoolSub: localStorage.getItem('schoolSub') ?? '',
  });
  const { data: getExternalPersonEP } = useGetExternalPerson({
    type: 'EP',
    schoolOid: school?.oid ?? null,
    schoolSub: localStorage.getItem('schoolSub') ?? '',
  });

  const getGroupKey = (grade: string, className: string) => {
    const g = grade.trim();
    const c = className.trim();

    // 🔥 세는 className 기준으로 별도 그룹
    if (c.endsWith('세')) {
      return `${c}`; // 예: "5세"
    }

    return g;
  };

  // ✅ grade 기준으로 그룹화 및 정렬
  const groupedByGrade = useMemo(() => {
    const group: Record<string, GetSchoolSchoolOidAffiliationForm[]> = {};

    list?.forEach((item) => {
      const key = getGroupKey(item.grade, item.className);

      if (!group[key]) group[key] = [];
      group[key].push(item);
    });

    const getPriority = (grade: string, className: string) => {
      const g = grade.trim();
      const c = className.trim();

      if (g.startsWith('유')) return 0;
      if (g.startsWith('만')) return 1;

      if (c.endsWith('세')) return 2;

      if (/^\d+$/.test(g)) return 3;

      if (g.startsWith('초')) return 4;
      if (g.startsWith('중')) return 5;
      if (g.startsWith('고')) return 6;

      if (/^\d+-\d+$/.test(g)) return 99;

      return 100;
    };

    const sortedGrades = Object.keys(group).sort((a, b) => {
      const aItem = group[a][0];
      const bItem = group[b][0];

      const p1 = getPriority(aItem.grade, aItem.className);
      const p2 = getPriority(bItem.grade, bItem.className);

      if (p1 !== p2) return p1 - p2;

      const aG = aItem.grade.trim();
      const bG = bItem.grade.trim();

      const aC = aItem.className.trim();
      const bC = bItem.className.trim();

      // 🔥 세는 className 숫자로 비교
      if (p1 === 2) {
        return parseInt(aC) - parseInt(bC);
      }

      if (p1 === 3) {
        return Number(aG) - Number(bG);
      }

      if (p1 === 99) {
        const [a1, a2] = aG.split('-').map(Number);
        const [b1, b2] = bG.split('-').map(Number);

        if (a1 !== b1) return a1 - b1;
        return a2 - b2;
      }

      return aG.localeCompare(bG);
    });

    return sortedGrades.map((grade) => {
      const sortedItems = [...group[grade]].sort((a, b) => {
        const aNum = Number(a.className);
        const bNum = Number(b.className);

        const aIsNumber = !Number.isNaN(aNum);
        const bIsNumber = !Number.isNaN(bNum);

        if (aIsNumber && bIsNumber) return aNum - bNum;
        if (aIsNumber) return -1;
        if (bIsNumber) return 1;

        return a.className.localeCompare(b.className);
      });

      return {
        grade,
        items: sortedItems,
      };
    });
  }, [list]);

  const handleClickItem = (item: GetSchoolSchoolOidAffiliationForm) => {
    if (data?.mid !== undefined) {
      onSelect(
        data?.mid,
        {
          flag: 'S',
          grade: item.grade,
          className: item.className,
          name: '',
          specialYn: '',
          tocareYn: '',
          category: '',
        },
        1,
        { x: pos.x, y: pos.y },
      );
    }
    onClose(1, data?.mid ?? 0);
  };

  const handleClickTeacher = (value: string) => {
    if (data?.mid !== undefined) {
      onSelect(
        data?.mid,
        {
          flag: 'W',
          category: value,
          name: '',
          grade: '',
          specialYn: '',
          tocareYn: '',
          className: '',
        },
        1,
        { x: pos.x, y: pos.y },
      );
    }
    onClose(1, data?.mid ?? 0);
  };

  const handleClickExternalStudent = () => {
    if (data?.mid !== undefined) {
      onSelect(
        data?.mid,
        {
          flag: 'ES',
          category: '',
          name: '',
          grade: '',
          specialYn: '',
          tocareYn: '',
          className: '',
        },
        1,
        { x: pos.x, y: pos.y },
      );
    }
    onClose(1, data?.mid ?? 0);
  };

  const handleClickExternalPerson = () => {
    if (data?.mid !== undefined) {
      onSelect(
        data?.mid,
        {
          flag: 'EP',
          category: '',
          name: '',
          grade: '',
          specialYn: '',
          tocareYn: '',
          className: '',
        },
        1,
        { x: pos.x, y: pos.y },
      );
    }
    onClose(1, data?.mid ?? 0);
  };

  const isDifferent = useMemo(() => {
    if (!list || list.length === 0) return false;

    const baseSchoolSub = list[0].schoolSub;

    return list.some((item) => item.schoolSub !== baseSchoolSub);
  }, [list]);

  const isSearchMode = memberParams.keyword !== '';

  const formatLabel = (grade: string, className: string) => {
    const g = grade.trim();
    const c = className.trim();

    return `${g}-${c}`;
  };

  return (
    <DraggableWrapper
      position={pos}
      onPositionChange={setPos}
      style={{ width: 'fit-content' }}
      cancel='input, button'
    >
      <div className='popup_wrap ver3 fade-in-1 w-fit'>
        <header className='popup_header' style={{ cursor: 'move' }}>
          <div className='input_btn_group popup_input_group'>
            <input
              type='text'
              className='my_input'
              placeholder='이름을 입력해주세요.'
              value={memberParams.keyword}
              onChange={(e) => {
                setMemberParams((prev) => ({
                  ...prev,
                  keyword: e.target.value,
                }));
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setMemberParams((prev) => ({
                    ...prev,
                    keyword: keyword.trim(),
                  }));
                }
              }}
            />
            {/* <button
              className='input_btn color2'
              onClick={() =>
                setMemberParams((prev) => ({
                  ...prev,
                  keyword: keyword.trim(),
                }))
              }
            >
              검색
            </button> */}
          </div>
          <button className='popup_closed' onClick={() => onClose(2)}>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon2.svg`}
            />
          </button>
        </header>

        <main className='popup_body'>
          <div className='popup-scroll-container'>
            <div className='grid-layout'>
              {!isSearchMode && (
                <>
                  {groupedByGrade.map(({ items }) => {
                    return (
                      <div className='column bold' key={items[0]?.grade}>
                        {items.map((item) => {
                          const label = formatLabel(item.grade, item.className);

                          return (
                            <button
                              className='content bold'
                              onClick={() => handleClickItem(item)}
                            >
                              {!isDifferent ? (
                                <>
                                  {label}
                                  <span>&nbsp;</span>
                                </>
                              ) : (
                                `${schoolTypeMap[item.schoolSub]}${label}`
                              )}
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </>
              )}
              {isSearchMode && (
                <div className='grid-layout'>
                  {getSchoolSchoolOidMember?.length > 0 ? (
                    getSchoolSchoolOidMember.map(
                      (item: GetSchoolSchoolOidMemberForm) => (
                        <button
                          className='item p-5px'
                          onClick={() => {
                            if (data?.mid !== undefined) {
                              //                        name: item.name,
                              // gender: item.gender,
                              // patientOid: item.oid,
                              // specialYn: item.specialYn,
                              // tocareYn: item.tocareYn,
                              onSelect(
                                data.mid,
                                {
                                  flag: item.type,
                                  name: item.name,
                                  gender: item.gender,
                                  patientOid: item.oid,
                                  grade: item.grade ?? '',
                                  className: item.className ?? '',
                                  specialYn: item.specialYn,
                                  tocareYn: item.tocareYn,
                                  category: item.category ?? '',
                                },
                                99,
                                { x: pos.x, y: pos.y },
                              );
                              onClose(1, data?.mid ?? 0);
                            }
                          }}
                        >
                          <div
                            className={
                              item.specialYn === 'Y' && item.tocareYn === 'N'
                                ? 'mark1'
                                : item.specialYn === 'N' &&
                                    item.tocareYn === 'Y'
                                  ? 'mark2'
                                  : item.specialYn === 'Y' &&
                                      item.tocareYn === 'Y'
                                    ? 'mark3'
                                    : ''
                            }
                          >
                            {item.type === 'S' && item.classroom
                              ? `${item.classroom}/`
                              : ''}
                            {item.type === 'W' && item.category
                              ? `${item.category === 'T' ? '교원' : item.category === 'E' ? '직원' : ''}/`
                              : ''}
                            {ellipsisName(item.name)}/
                            {item.gender === 'M' ? '남' : '여'}
                          </div>
                        </button>
                      ),
                    )
                  ) : (
                    // ❗ 검색 결과 없으면 아무것도 안 보여줌
                    <div className='column'>
                      <span className='content no_result'>
                        ❗ 검색 결과 없음
                      </span>
                    </div>
                  )}
                </div>
              )}
              {!isSearchMode && (
                <div className='column bold'>
                  {getSchoolSchoolOidWorkerT?.length > 0 && (
                    <button
                      className='content bold'
                      onClick={(e) => handleClickTeacher('T')}
                    >
                      교원
                    </button>
                  )}
                  {getSchoolSchoolOidWorkerE?.length > 0 && (
                    <button
                      className='content bold'
                      onClick={(e) => handleClickTeacher('E')}
                    >
                      직원
                    </button>
                  )}
                  {getExternalPersonES?.length > 0 && (
                    <button
                      className='content bold'
                      onClick={handleClickExternalStudent}
                    >
                      외부학생
                    </button>
                  )}
                  {getExternalPersonEP?.length > 0 && (
                    <button
                      className='content bold'
                      onClick={handleClickExternalPerson}
                    >
                      기타외부인
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </DraggableWrapper>
  );
};

export default Select1;
