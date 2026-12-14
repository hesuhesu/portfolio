import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import ToggleSwitch from '../../../../../common/components/basic/ToggleSwitch';
import TotalBtn from '../../../../../common/components/basic/TotalBtn';
import { useModal } from '../../../../../common/hooks/useModal';
import { usePrint } from '../../../../../common/hooks/usePrint';
import MedicineDetailInfoModal from '../../../../../common/mod/MedicineDetailInfoModal';
import { aiInfo, jwtInfo, schoolInfo } from '../../../../../common/state';
import { formatTime } from '../../../../../common/utils/formatTime';
import { maskName } from '../../../../../common/utils/maskName';
import { ScrollToRowWrapper } from '../../../../../common/wrapper/ScrollToRowWrapperProps';
import { useGetAdminMedicalSurvey } from '../../../../../hooks/admin-medical-survey/useGetAdminMedicalSurvey';
import { useGetDiaryLog } from '../../../../../hooks/diary/useGetDiaryLog';
import { usePatchDiaryLog } from '../../../../../hooks/diary/usePatchDiaryLog';
import { usePostDiaryLog } from '../../../../../hooks/diary/usePostDiaryLog';
import { usePostDiaryLogRollback } from '../../../../../hooks/diary/usePostDiaryLogRollback';
import { useDeleteMyTreatment } from '../../../../../hooks/my-treatment/useDeleteMYTreatment';
import { useGetMyTreatment } from '../../../../../hooks/my-treatment/useGetMyTreatment';
import { usePostMyTreatment } from '../../../../../hooks/my-treatment/usePostMyTreatment';
import { useGetSchoolSchoolOidAffiliation } from '../../../../../hooks/school/useGetSchoolSchoolOidAffiliation';
import { useDeleteSymptomLogSymptomLogOid } from '../../../../../hooks/symptom/useDeleteSymptomLogSymptomLogOid';
import { usePatchSymptomLogOidContent } from '../../../../../hooks/symptom/usePatchSymptomLogOidContent';
import { usePatchTreatmentLogOidContent } from '../../../../../hooks/symptom/usePatchTreatmentLogOidContent';
import { useDeleteTreatmentLogTreatmentLogOid } from '../../../../../hooks/treatment-log/useDeleteTreatmentLogTreatmentLogOid';
import { GetAdminProgramManagementForm } from '../../../../../interface/admin-program-management';
import { GetCommcodeForm } from '../../../../../interface/commcode';
import {
  defaultGetDiaryLogApiForm,
  defaultPostDiaryLogApiForm,
  GetDiaryForm,
  GetDiaryLogApiForm,
  GetDiayLogFormImageList,
  GetDiayLogFormSymptomListForm,
  GetDiayLogFormTreatmentListForm,
} from '../../../../../interface/diary';
import {
  defaultGetSchoolSchoolOidAffiliationApiForm,
  GetSchoolSchoolOidAffiliationApiForm,
} from '../../../../../interface/school';
import { usePopup } from '../../hooks/usePopup';
import AddStudentModal from '../../mod/AddStudentModal';
import ExcelDownloadModal from '../../mod/ExcelDownloadModal';
import JournalCopyModal from '../../mod/JournalCopyModal';
import HealthUtilizationRecordPopup from '../../popups/HealthUtilizationRecordPopup';
import PictureUploadPopup from '../../popups/PictureUploadPopup';
import QuestionnairePopup from '../../popups/QuestionnairePopup';
import Select1 from '../../popups/Select1';
import Select2 from '../../popups/Select2';
import Select3 from '../../popups/Select3';
import Select3Detail from '../../popups/Select3Detail';
import Select4 from '../../popups/Select4';
import { useSearchParams } from 'react-router-dom';
import { yearChanging } from '../../../../../common/utils/yearChanging';
import { toHHmm } from '../../../../../utils/timeUtils';

const MAX_ROWS = 300;

interface Hover3Type {
  rect: DOMRect;
  data: {
    patient: {
      healthMemo?: string;
      caution?: string;
    };
  };
}

export type Row = {
  caution: string | undefined;
  healthMemo: string | undefined;
  mid: number; // 생성 번째 수
  diaryLogOid: number | null;
  diaryOid: number | null;
  patientOid: number | null;
  flag: string;
  category: string;
  exitTime: string;
  treater: string;
  grade: string;
  className: string;
  stdNo: string;
  name: string;
  gender: string;
  tocareYn: string;
  specialYn: string;
  medicalSurveyOid: number | null;
  symptomList: GetDiayLogFormSymptomListForm[];
  treatmentList: GetDiayLogFormTreatmentListForm[];
  imageList: GetDiayLogFormImageList[];
  ltime: string;
  selected: boolean;
  symptomCategory: GetCommcodeForm | null; // 임시 증상 저장 필드
  myTreatmentYn: string;
  healthConsultationCardOid?: number | null;
  hospitalTransferOid?: number | null;
};

const TabContainer = ({
  getDiary,
  diaryOid,
  schoolSub,
  getAdminProgramManagement,
}: {
  getDiary: GetDiaryForm;
  diaryOid: number;
  schoolSub: string;
  getAdminProgramManagement: GetAdminProgramManagementForm;
}) => {
  const qc = useQueryClient();
  const jwt = useAtomValue(jwtInfo);
  const school = useAtomValue(schoolInfo);
  const setAiString = useSetAtom(aiInfo);

  const { handleModal } = useModal();

  const { popups, openPopup, closePopup } = usePopup();

  // 프린트 hook
  const { printRef, handlePrint } = usePrint();

  const tableRef = useRef<HTMLDivElement>(null);

  // hover 툴팁
  const [hover, setHover] = useState<boolean>(false);
  const [hover2, setHover2] = useState<boolean>(false);
  const [hover3, setHover3] = useState<Hover3Type | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const date = searchParams.get('date') ?? '';
  const nonTodayConfirmPassedDateRef = useRef<string | null>(null);
  const pendingClickTargetRef = useRef<EventTarget | null>(null);
  const confirmNonTodayEditOnce = () => {
    const today = dayjs().format('YYYY-MM-DD');
    if (date === today) {
      nonTodayConfirmPassedDateRef.current = null;
      return true;
    }
    if (nonTodayConfirmPassedDateRef.current === date) {
      return true;
    }
    const moveToToday = () => {
      const today = dayjs().format('YYYY-MM-DD');
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('date', today);
      nonTodayConfirmPassedDateRef.current = null;
      pendingClickTargetRef.current = null;
      setSearchParams(nextParams);
    };
    handleModal({
      isOpen: true,
      title: '알림',
      contents: '오늘 날짜가 아닙니다. 그래도 입력하시겠습니까?',
      type: 'select',
      btnText2: '오늘날짜로 이동',
      closeAction: moveToToday,
      callback: () => {
        nonTodayConfirmPassedDateRef.current = date;
        const target = pendingClickTargetRef.current as HTMLElement | null;
        pendingClickTargetRef.current = null;
        target?.dispatchEvent(
          new MouseEvent('click', {
            bubbles: true,
            cancelable: true,
            view: window,
          }),
        );
      },
    });
    return false;
  };

  // 학생추가 모달
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const generateInitialRows = (count: number): Row[] => {
    return Array.from({ length: count }).map((_, idx) => ({
      caution: '',
      healthMemo: '',
      mid: idx + 1,
      diaryLogOid: null,
      diaryOid: null,
      patientOid: null,
      flag: '',
      category: '',
      exitTime: '',
      treater: '',
      grade: '',
      className: '',
      stdNo: '',
      name: '',
      gender: '',
      tocareYn: 'N',
      specialYn: 'N',
      symptomList: [],
      treatmentList: [],
      ltime: '',
      imageList: [],
      selected: false,
      symptomCategory: null, // 임시 증상 저장 필드
      medicalSurveyOid: null,
      myTreatmentYn: 'N',
    }));
  };

  // ✅ 행 데이터 상태 관리
  const [rows, setRows] = useState<Row[]>(() => generateInitialRows(MAX_ROWS));

  const [selectRow, setSelectRow] = useState<number | null>(null);

  // ✅ 행 수 입력 상태
  const [addCount, setAddCount] = useState(100);
  // ✅ 글자 크기 상태
  const [fontSize, setFontSize] = useState<number>(15);
  // 입실/퇴실 열람
  const [checkInView, setCheckInView] = useState<boolean>(true);
  const [checkOutView, setCheckOutView] = useState<boolean>(true);

  const [sortStates, setSortStates] = useState({
    no: null,
    grade: null,
    name: null,
  });
  const sortedData = useMemo(() => {
    if (!rows) return [];

    if (!sortStates.no && !sortStates.grade && !sortStates.name) {
      return rows; // 정렬 안 하면 그대로 반환
    }

    let result = [...rows];

    // 공통: 빈 값이면 맨 아래로 보내는 유틸
    const pushEmptyBottom = (
      aVal: string | number | null | undefined,
      bVal: string | number | null | undefined,
    ) => {
      const aEmpty = aVal === '' || aVal === null || aVal === undefined;
      const bEmpty = bVal === '' || bVal === null || bVal === undefined;

      if (aEmpty && !bEmpty) return 1; // a는 비어있고 b는 정상 → a 아래로
      if (!aEmpty && bEmpty) return -1; // b는 비어있고 a는 정상 → b 아래로
      if (aEmpty && bEmpty) return 0; // 둘 다 비어 있으면 순서 유지
      return null; // 둘 다 정상값 → 추가 비교 필요
    };

    // no 정렬
    if (sortStates.no) {
      result.sort((a, b) => {
        const chk = pushEmptyBottom(a.flag, b.flag);
        if (chk !== null) return chk;

        return sortStates.no === 'up' ? a.mid - b.mid : b.mid - a.mid;
      });
    }

    // grade 정렬
    if (sortStates.grade) {
      result.sort((a, b) => {
        const v1 = `${a.grade}-${a.className}` || '';
        const v2 = `${b.grade}-${b.className}` || '';

        const chk = pushEmptyBottom(a.flag, b.flag);
        if (chk !== null) return chk;

        return sortStates.grade === 'up'
          ? v1.localeCompare(v2)
          : v2.localeCompare(v1);
      });
    }

    // name 정렬
    if (sortStates.name) {
      result.sort((a, b) => {
        const n1 = a.name ?? '';
        const n2 = b.name ?? '';

        const chk = pushEmptyBottom(n1, n2);
        if (chk !== null) return chk;

        return sortStates.name === 'up'
          ? n1.localeCompare(n2)
          : n2.localeCompare(n1);
      });
    }

    return result;
  }, [rows, sortStates]);

  const toggleSort = (column: keyof typeof sortStates) => {
    setSortStates((prev) => {
      const next =
        prev[column] === null
          ? 'up'
          : prev[column] === 'up'
            ? 'down'
            : null;
      return {
        no: null,
        grade: null,
        name: null,
        [column]: next,
      };
    });
  };
  const getSortClass = (column: keyof typeof sortStates) => {
    const state = sortStates[column];
    return state ? `sort sort_${state}_red` : 'sort sort_down';
  };

  // ✅ school + schoolSub 준비 시 학교 목록 fetch
  const gradeClassSearchParams = useMemo(() => {
    if (!school || !schoolSub) return null;
    return {
      ...defaultGetSchoolSchoolOidAffiliationApiForm,
      schoolOid: Number(school.oid),
      schoolType: school.type,
      schoolSub: schoolSub,
      year: yearChanging(date) ?? yearChanging(dayjs().format('YYYY-MM-DD')),
    } as GetSchoolSchoolOidAffiliationApiForm;
  }, [school, schoolSub, searchParams]);

  const { data: getSchoolSchoolOidAffiliation } =
    useGetSchoolSchoolOidAffiliation(gradeClassSearchParams!);

  // ✅ diaryLog fetch
  const diaryLogSearchParams = useMemo(() => {
    if (!diaryOid || !schoolSub) return null;
    return {
      ...defaultGetDiaryLogApiForm,
      diaryOid,
      schoolSub,
    } as GetDiaryLogApiForm;
  }, [diaryOid, schoolSub]);
  const { data: getDiaryLog } = useGetDiaryLog(diaryLogSearchParams!);
  const { mutate: postDiaryLog } = usePostDiaryLog();
  const { mutate: deleteSymptomLogSymptomLogOid } =
    useDeleteSymptomLogSymptomLogOid();
  const { mutate: patchDiaryLog } = usePatchDiaryLog();
  const { mutate: deleteTreatmentLogTreatmentLogOid } =
    useDeleteTreatmentLogTreatmentLogOid();
  const { mutate: postMyTreatment } = usePostMyTreatment();
  const { mutate: deleteMyTreatment } = useDeleteMyTreatment();
  const { mutate: postDiaryLogRollback } = usePostDiaryLogRollback();

  const { mutate: patchSymptomLogOidContent } = usePatchSymptomLogOidContent();
  const { mutate: patchTreatmentLogOidContent } =
    usePatchTreatmentLogOidContent();

  const treaterStats = useMemo(() => {
    return rows.reduce((acc: Record<string, number>, row) => {
      if (row.treater) {
        acc[row.treater] = (acc[row.treater] || 0) + 1;
      }
      return acc;
    }, {});
  }, [rows]);

  const [lastUpdatedRow, setLastUpdatedRow] = useState<number | null>(null);

  const myTreatmentSearchParams = useMemo(
    () => ({
      schoolOid: Number(school?.oid) || null,
      symptom: '',
      symptomCategoryCodeList: '',
    }),
    [school?.oid],
  );
  const { data: myTreatmentList = [] } = useGetMyTreatment(
    myTreatmentSearchParams,
  );

  const buildRowSignature = (target: any) => {
    const symptomList = (target?.symptomList ?? [])
      .map((sym: any) =>
        typeof sym === 'string' ? sym : String(sym?.name ?? sym?.symptom ?? ''),
      )
      .map((name: string) => name.split('(')[0].trim())
      .filter(Boolean)
      .sort();

    const treatmentList = (target?.treatmentList ?? [])
      .map((tr: any) => {
        const medicineOid =
          tr?.medicineOid === null || tr?.medicineOid === undefined
            ? ''
            : String(tr.medicineOid);
        const treatment = String(tr?.treatment ?? '').trim();
        return `${medicineOid}|${treatment}`;
      })
      .filter((val: string) => val !== '|')
      .sort();

    return `S:${symptomList.join('||')}__T:${treatmentList.join('||')}`;
  };

  const hasCustomPrescriptionSourceData = (target: any) => {
    const symptomLength = Array.isArray(target?.symptomList)
      ? target.symptomList.length
      : 0;
    const treatmentLength = Array.isArray(target?.treatmentList)
      ? target.treatmentList.length
      : 0;
    return symptomLength > 0 || treatmentLength > 0;
  };

  const myTreatmentSignatureMap = useMemo(() => {
    const map = new Map<string, string[]>();
    (myTreatmentList as any[])?.forEach((item: any) => {
      if (!hasCustomPrescriptionSourceData(item)) return;
      const signature = buildRowSignature({
        symptomList: item?.symptomList ?? [],
        treatmentList: item?.treatmentList ?? [],
      });
      const treatNo = String(item?.treatNo ?? item?.treatmentNumber ?? '');
      if (!treatNo) return;
      if (!map.has(signature)) map.set(signature, []);
      map.get(signature)!.push(treatNo);
    });
    return map;
  }, [myTreatmentList]);

  const getMatchedTreatmentNumbers = (row: Row) => {
    if (!hasCustomPrescriptionSourceData(row)) return [];
    const signature = buildRowSignature(row);
    return myTreatmentSignatureMap.get(signature) || [];
  };

  const isCustomPrescriptionActive = (row: Row) => {
    if (!hasCustomPrescriptionSourceData(row)) return false;
    return getMatchedTreatmentNumbers(row).length > 0;
  };

  useEffect(() => {
    if (getDiaryLog) {
      setRows(() => {
        // 이전 상태를 완전히 초기화
        const updated = generateInitialRows(MAX_ROWS);
        getDiaryLog.forEach((data: any, idx: number) => {
          if (!updated[idx]) return;
          updated[idx] = {
            ...updated[idx],
            ...data,
            diaryLogOid: data.oid,
            mid: idx + 1,
            selected: false,
            category:
              data.flag === 'W' && data.className === '교원'
                ? 'T'
                : data.flag === 'W' && data.className === '직원'
                  ? 'E'
                  : '',
            tocareYn: data.tocareYn,
            specialYn: data.specialYn ? data.specialYn : 'N',
            symptomList:
              data.symptomList === null || data.symptomList?.length === 0
                ? []
                : data.symptomList,
            treatmentList:
              data.treatmentList === null || data.treatmentList?.length === 0
                ? []
                : data.treatmentList,
            flagYn: data.flagYn ? data.flagYn : 'N',
            ltime: data.ltime ? data.ltime.slice(0, -3) : '',
            exitTime: data.exitTime ? data.exitTime.slice(0, -3) : '',
          };
        });

        setLastUpdatedRow(getDiaryLog.length);
        return updated;
      });
    }
  }, [getDiaryLog]);

  // ✅ 행 추가 함수 -> 주석 처리로 일단 냅둠
  const handleAddRows = () => {
    setRows((prev: Row[]) => {
      const remaining = MAX_ROWS - prev.length;
      if (remaining <= 0) return prev; // 이미 최대면 추가 안 함

      const count = Math.min(addCount, remaining);

      // 🔥 현재 존재하는 mid 중 최대값을 기준으로 새로운 mid 시작
      const maxMid =
        prev.length > 0 ? Math.max(...prev.map((row) => row.mid)) : 0;

      const newRows: Row[] = Array.from({ length: count }).map((_, idx) => ({
        mid: maxMid + idx + 1, // ✅ 항상 고유한 mid 생성
        diaryLogOid: null,
        diaryOid: null,
        patientOid: null,
        flag: '',
        category: '',
        exitTime: '',
        treater: '',
        grade: '',
        className: '',
        stdNo: '',
        name: '',
        gender: '',
        tocareYn: 'N',
        specialYn: 'N',
        symptomList: [],
        treatmentList: [],
        ltime: '',
        imageList: [],
        selected: false,
        symptomCategory: null,
        caution: '',
        healthMemo: '',
        medicalSurveyOid: null,
        myTreatmentYn: 'N',
        healthConsultationCardOid: null,
        hospitalTransferOid: null,
      }));

      return [...prev, ...newRows];
    });
  };

  // ✅ 행 수 조절 함수 -> 주석 처리로 일단 냅둠
  const handleChangeCount = (delta: number) =>
    setAddCount((prev) => Math.max(1, Math.min(prev + delta, 100))); // 1~100개 제한

  const deleteTargets = rows
    .filter((r) => r.selected && r.diaryLogOid !== null)
    .map((r) => r.mid);

  const handleRowDelete = () => {
    const selectedRows = rows.filter((row) => row.selected);
    if (selectedRows.length === 0) {
      handleModal({
        isOpen: true,
        contents: '삭제할 행이 없습니다.',
        type: 'alert',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '행 데이터 삭제',
      contents: '선택한 행의 데이터를 삭제하시겠습니까?',
      type: 'select',
      callback: () => {
        patchDiaryLog(
          rows
            .filter((row: Row) => row.selected && row.diaryLogOid !== null)
            .map((row: Row) => row.diaryLogOid!),
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                setRows((prev) =>
                  prev.map((row) =>
                    row.selected
                      ? {
                          ...row,
                          caution: '',
                          healthMemo: '',
                          diaryLogOid: null,
                          diaryOid: null,
                          patientOid: null,
                          flag: '',
                          category: '',
                          exitTime: '',
                          treater: '',
                          grade: '',
                          className: '',
                          stdNo: '',
                          name: '',
                          gender: '',
                          tocareYn: 'N',
                          specialYn: 'N',
                          symptomList: [],
                          treatmentList: [],
                          ltime: '',
                          imageList: [],
                          selected: false,
                          symptomCategory: null, // 임시 증상 저장 필드
                          medicalSurveyOid: null,
                        }
                      : row,
                  ),
                );
              }
            },
          },
        );
      },
    });
  };

  const toggleRowSelect = (id: number) => {
    setRows((prev) =>
      prev.map((row) =>
        row.mid === id ? { ...row, selected: !row.selected } : row,
      ),
    );
  };
  const toggleSelectAll = () => {
    const allSelected = rows.every((row) => row.selected);
    setRows((prev) => prev.map((row) => ({ ...row, selected: !allSelected })));
  };

  // ✅ 일지 복사 로직
  const handleCopyJournal = () => {
    if (rows?.map((row) => row.selected).filter(Boolean).length === 0) {
      handleModal({
        isOpen: true,
        title: '확인',
        contents:
          '기록을 선택하지 않으면\n전체 기록이 복사(이동) 됩니다.\n전체 기록을 복사(이동) 하시겠습니까?',
        type: 'select',
        callback: () => {
          handleModal({
            isOpen: true,
            title: '일지복사',
            contents: <JournalCopyModal rows={rows} diaryOid={diaryOid} />,
            width: '435px',
            type: '',
            depth: 2,
          });
        },
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '일지복사',
      contents: <JournalCopyModal rows={rows} diaryOid={diaryOid} />,
      width: '435px',
      type: '',
    });
  };

  // ✅ 실행 취소 로직
  const handleStartCancel = () => {
    postDiaryLogRollback({
      memberOid: Number(jwt?.['1004IlgUserOid']),
      schoolOid: Number(school?.oid),
      diaryOid: diaryOid,
    });
  };

  // ✅ 엑셀 다운로드
  const handleExcelDownload = () => {
    handleModal({
      isOpen: true,
      title: '엑셀출력 옵션 설정',
      contents: <ExcelDownloadModal />,
      width: '675px',
      type: '',
    });
  };

  // ✅ 업데이트 로직 <매우 중요>
  /**
   *
   * @param rowMid => 행 고유 mid
   * @param updatedFields => 업데이트 항목
   * @param selectNumber => 몇 번째 선택지 팝업인지 (1,2,3 => 기본 선택지, 4 => 증상 상세, 5 => 처치, 6 => 사진)
   * @param pos => 팝업 위치
   */
  const handleRowUpdate = (
    rowMid: number,
    updatedFields: Partial<Row>,
    selectNumber: number,
    pos: { x: number; y: number },
  ) => {
    // 1. 학년 반 교직원 선택
    if (selectNumber === 1) {
      setRows((prev) =>
        prev.map((row) =>
          row.mid === rowMid
            ? {
                ...row,
                ...updatedFields,
                name: '',
                gender: '',
              }
            : row,
        ),
      );
      openPopup(
        'select2',
        {
          x: pos.x,
          y: pos.y,
        },
        { ...rows?.find((row) => row.mid === rowMid), ...updatedFields },
      );
      setSelectRow(rowMid);
    }
    // 2. 이름 선택
    else if (selectNumber === 2) {
      const bigData = { ...rows?.find((row) => row.mid === rowMid) };
      const payload = {
        ...defaultPostDiaryLogApiForm,
        ...bigData,
        diaryLogOid: bigData.diaryLogOid ?? null,
        schoolOid: Number(school?.oid),
        diaryOid: diaryOid,
        flag: String(bigData.flag),
        entryTime: bigData.ltime ? bigData.ltime : dayjs().format('HH:mm'),
        exitTime: bigData.exitTime ? bigData.exitTime : null,
        patientOid: Number(updatedFields.patientOid),
        treater: bigData.treater ? String(bigData.treater) : String(jwt?.name),
      };
      // oid 가 없었을 때
      if (bigData?.diaryLogOid === null) {
        postDiaryLog(
          {
            data: {
              ...payload,
              memberOid: Number(jwt?.['1004IlgUserOid']),
              type: 'DIARY_LOG_INSERT',
            },
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                setRows((prev) =>
                  prev.map((row) =>
                    row.mid === rowMid
                      ? {
                          ...row,
                          ...updatedFields,
                          diaryLogOid: res?.data?.result?.diarylogOid, // 신규 oid 추가로 갱신
                          ltime: res?.data?.result?.entryTime,
                          exitTime: res?.data?.result?.exitTime,
                          treater: res?.data?.result?.treater,
                          healthMemo: res?.data?.result?.healthMemo,
                          caution: res?.data?.result?.caution,
                        }
                      : row,
                  ),
                );
                if (getAdminProgramManagement?.logPopupYn === 'Y') {
                  openPopup(
                    'healthRecord',
                    {
                      x: pos.x,
                      y: pos.y,
                    },
                    {
                      ...bigData,
                      ...updatedFields,
                      diaryLogOid: res?.data?.result?.diarylogOid,
                      ltime: res?.data?.result?.entryTime,
                      exitTime: res?.data?.result?.exitTime,
                      treater: res?.data?.result?.treater,
                    },
                  );
                }
                // else {
                //   if (
                //     updatedFields?.specialYn === 'N' &&
                //     updatedFields?.tocareYn === 'N'
                //   ) {
                //     openPopup(
                //       'healthRecord',
                //       {
                //         x: pos.x,
                //         y: pos.y,
                //       },
                //       {
                //         ...bigData,
                //         ...updatedFields,
                //         diaryLogOid: res?.data?.result?.diarylogOid,
                //         ltime: res?.data?.result?.entryTime,
                //         exitTime: res?.data?.result?.exitTime,
                //         treater: res?.data?.result?.treater,
                //       },
                //     );
                //   }
                // }

                return;
              }
            },
          },
        );
      } else {
        postDiaryLog(
          {
            data: {
              ...payload,
              memberOid: Number(jwt?.['1004IlgUserOid']),
              type: 'PATIENT_UPDATE',
            },
            modify: true,
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                setRows((prev) =>
                  prev.map((row) =>
                    row.mid === rowMid
                      ? {
                          ...row,
                          ...updatedFields,
                          healthMemo: res?.data?.result?.healthMemo,
                          caution: res?.data?.result?.caution,
                        }
                      : row,
                  ),
                );
                if (getAdminProgramManagement?.logPopupYn === 'Y') {
                  openPopup(
                    'healthRecord',
                    {
                      x: pos.x,
                      y: pos.y,
                    },
                    {
                      ...bigData,
                      ...updatedFields,
                    },
                  );
                  // } else {
                  //   if (
                  //     updatedFields?.specialYn === 'N' &&
                  //     updatedFields?.tocareYn === 'N'
                  //   ) {
                  //     openPopup(
                  //       'healthRecord',
                  //       {
                  //         x: pos.x,
                  //         y: pos.y,
                  //       },
                  //       {
                  //         ...bigData,
                  //         ...updatedFields,
                  //       },
                  //     );
                  //   }
                }
                return;
              }
            },
          },
        );
      }
    }
    // 3. 증상 선택
    else if (selectNumber === 3) {
      setRows((prev) =>
        prev.map((row) =>
          row.mid === rowMid ? { ...row, ...updatedFields } : row,
        ),
      );
      openPopup(
        'select3Detail',
        {
          x: pos.x,
          y: pos.y,
        },
        { ...rows?.find((row) => row.mid === rowMid), ...updatedFields },
      );
    } else if (selectNumber === 99) {
      const bigData = { ...rows?.find((row) => row.mid === rowMid) };
      const payload = {
        ...defaultPostDiaryLogApiForm,
        ...bigData,
        name: updatedFields?.name ?? bigData.name,
        grade: updatedFields?.grade ?? bigData.grade,
        className: updatedFields?.className ?? bigData.className,
        specialYn: updatedFields?.specialYn ?? bigData.specialYn,
        tocareYn: updatedFields?.tocareYn ?? bigData.tocareYn,
        category: updatedFields?.category ?? bigData.category,
        diaryLogOid: bigData.diaryLogOid ?? null,
        schoolOid: Number(school?.oid),
        diaryOid: diaryOid,
        // flag: String(bigData.flag),
        flag: updatedFields.flag || '',
        entryTime: bigData.ltime ? bigData.ltime : dayjs().format('HH:mm'),
        exitTime: bigData.exitTime ? bigData.exitTime : null,
        // patientOid: Number(updatedFields.patientOid),
        patientOid: updatedFields.patientOid || null,
        treater: bigData.treater ? String(bigData.treater) : String(jwt?.name),
      };
      // oid 가 없었을 때
      if (bigData?.diaryLogOid === null) {
        postDiaryLog(
          {
            data: {
              ...payload,
              memberOid: Number(jwt?.['1004IlgUserOid']),
              type: 'DIARY_LOG_INSERT',
            },
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                setRows((prev) =>
                  prev.map((row) =>
                    row.mid === rowMid
                      ? {
                          ...row,
                          ...updatedFields,
                          diaryLogOid: res?.data?.result?.diarylogOid, // 신규 oid 추가로 갱신
                          ltime: res?.data?.result?.entryTime,
                          exitTime: res?.data?.result?.exitTime,
                          treater: res?.data?.result?.treater,
                        }
                      : row,
                  ),
                );
                if (getAdminProgramManagement?.logPopupYn === 'Y') {
                  openPopup(
                    'healthRecord',
                    {
                      x: pos.x,
                      y: pos.y,
                    },
                    {
                      ...bigData,
                      ...updatedFields,
                      diaryLogOid: res?.data?.result?.diarylogOid,
                      ltime: res?.data?.result?.entryTime,
                      exitTime: res?.data?.result?.exitTime,
                      treater: res?.data?.result?.treater,
                    },
                  );
                } else {
                  if (
                    updatedFields?.specialYn === 'N' &&
                    updatedFields?.tocareYn === 'N'
                  ) {
                    openPopup(
                      'healthRecord',
                      {
                        x: pos.x,
                        y: pos.y,
                      },
                      {
                        ...bigData,
                        ...updatedFields,
                        diaryLogOid: res?.data?.result?.diarylogOid,
                        ltime: res?.data?.result?.entryTime,
                        exitTime: res?.data?.result?.exitTime,
                        treater: res?.data?.result?.treater,
                      },
                    );
                  }
                }

                return;
              }
            },
          },
        );
      } else {
        postDiaryLog(
          {
            data: {
              ...payload,
              memberOid: Number(jwt?.['1004IlgUserOid']),
              type: 'PATIENT_UPDATE',
            },
            modify: true,
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                setRows((prev) =>
                  prev.map((row) =>
                    row.mid === rowMid
                      ? {
                          ...row,
                          ...updatedFields,
                        }
                      : row,
                  ),
                );
                if (getAdminProgramManagement?.logPopupYn === 'Y') {
                  openPopup(
                    'healthRecord',
                    {
                      x: pos.x,
                      y: pos.y,
                    },
                    {
                      ...bigData,
                      ...updatedFields,
                    },
                  );
                  // } else {
                  //   if (
                  //     updatedFields?.specialYn === 'N' &&
                  //     updatedFields?.tocareYn === 'N'
                  //   ) {
                  //     openPopup(
                  //       'healthRecord',
                  //       {
                  //         x: pos.x,
                  //         y: pos.y,
                  //       },
                  //       {
                  //         ...bigData,
                  //         ...updatedFields,
                  //       },
                  //     );
                  //   }
                }
                return;
              }
            },
          },
        );
      }
    }
  };

  const handleClosePopup = (
    str:
      | 'healthRecord'
      | 'picture'
      | 'select1'
      | 'select2'
      | 'select3'
      | 'select3Detail'
      | 'select4',
    mode: number = 0,
  ) => {
    closePopup(str);
    // if (mode === 0) setSelectRow(null);
  };
  const handleOpenPopup = (
    str:
      | 'healthRecord'
      | 'picture'
      | 'select1'
      | 'select2'
      | 'select3'
      | 'select3Detail'
      | 'select4',
    e: React.MouseEvent<HTMLElement, MouseEvent>,
    row: Row,
  ) => {
    openPopup(str, { x: e.clientX, y: e.clientY }, { ...row });
    setSelectRow(row.mid);
  };

  // ✅ 증상 삭제
  const deleteSymptom = (mid: number, symptomLogOid: number) => {
    // const prevList = rows.find((row) => row.mid === mid)?.symptomList ?? [];
    deleteSymptomLogSymptomLogOid(
      { symptomLogOid: symptomLogOid, schoolOid: Number(school?.oid) },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            qc.invalidateQueries({
              queryKey: ['getDiaryDiaryOidDailyReport'],
            });
            setRows((prevRows) =>
              prevRows.map((row) =>
                row.mid === mid
                  ? {
                      ...row,
                      symptomList: row.symptomList.filter(
                        (sym) => sym.symptomLogOid !== symptomLogOid,
                      ),
                    }
                  : row,
              ),
            );
            return;
          }
        },
      },
    );
  };

  // ✅ 처치 및 처방 삭제
  const deleteTreatment = (mid: number, treatmentLogOid: number) => {
    deleteTreatmentLogTreatmentLogOid(
      {
        treatmentLogOid: treatmentLogOid,
        schoolOid: Number(school?.oid),
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            setRows((prevRows) =>
              prevRows.map((row) =>
                row.mid === mid
                  ? {
                      ...row,
                      treatmentList: row.treatmentList.filter(
                        (treat) => treat?.treatmentLogOid !== treatmentLogOid,
                      ),
                    }
                  : row,
              ),
            );
            return;
          }
        },
      },
    );
  };

  // ✅ 의약품 상세
  const handleDetailMedicine = (medicineOid: number) => {
    handleModal({
      isOpen: true,
      title: '의약품 상세 정보 보기',
      width: '520px',
      contents: <MedicineDetailInfoModal medicineOid={medicineOid} />,
      type: '',
    });
  };

  // ✅ 행별 맞춤 처방
  const handleCustomPrescription = (item: Row) => {
    const matchedTreatmentNumbers = getMatchedTreatmentNumbers(item);

    // 이미 등록된 동일 처방이면 즐겨찾기 해제(삭제)
    if (matchedTreatmentNumbers.length > 0) {
      deleteMyTreatment(
        {
          schoolOid: Number(school?.oid),
          treatmentNumber: matchedTreatmentNumbers,
        },
        {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              setRows((prevRows) =>
                prevRows.map((row) =>
                  row.mid === item.mid
                    ? {
                        ...row,
                        myTreatmentYn: 'N',
                      }
                    : row,
                ),
              );
              qc.invalidateQueries({ queryKey: ['getMyTreatment'] });
              handleModal({
                isOpen: true,
                contents: '맞춤 처방 등록을 해제했습니다.',
                type: 'alert',
              });
            }
          },
        },
      );
      return;
    }

    postMyTreatment(
      {
        schoolOid: Number(school?.oid),
        // info: [
        //   {
        //     symptomCodeList: item.symptomList?.map((sym) => sym.code),
        //     symptomOidList: item.symptomList?.map((sym) => sym.symptomOid),
        //     symptomBaseOidList: item.symptomList?.map(
        //       (sym) => sym.symptomBaseOid,
        //     ),
        //     treatmentList: item.treatmentList?.map((treat) => {
        //       return {
        //         treatmentCode: treat.treatmentCode,
        //         medicineOid: treat.medicineOid,
        //         treatment: treat.treatment,
        //       };
        //     }),
        //   },
        // ],
        diaryLogOid: item.diaryLogOid!,
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            setRows((prevRows) =>
              prevRows.map((row) =>
                row.mid === item.mid
                  ? {
                      ...row,
                      myTreatmentYn: 'Y',
                    }
                  : row,
              ),
            );
            qc.invalidateQueries({ queryKey: ['getMyTreatment'] });
          }
        },
      },
    );
  };

  // 선택 오류 모달
  const handleNotFoundSelect = (string: string) => {
    handleModal({
      isOpen: true,
      title: '선택 오류',
      contents: `${string}을(를) 선택해주세요.`,
      type: 'alert',
    });
  };

  // ai 추천
  const handleAiRecommend = (item: Row) => {
    setAiString(item.symptomList?.map((sym) => sym.name).join(', ') ?? '');
  };

  // 데이터 새로고침
  const handleReloadData = () => {
    handleModal({
      isOpen: true,
      title: '데이터 새로고침',
      contents:
        '현재 테이블이 새로 갱신됩니다.\n 위치가 재정렬됩니다. 진행하시겠습니까?',
      type: 'select',
      callback: () => qc.invalidateQueries({ queryKey: ['getDiaryLog'] }),
    });
  };

  // 보건지도, 통증척도, 침상안정, V/S측정 의 경우 괄호 안에 내용을 표시하도록 텍스트 추출
  const formatTreatmentDetail = (
    treatment: GetDiayLogFormTreatmentListForm,
  ) => {
    let detail = '';
    switch (treatment?.treatment) {
      case '보건지도':
        if (!treatment.treatmentDetail) break;

        if (treatment?.treatmentDetail?.healthGuide) {
          detail = '(' + treatment?.treatmentDetail?.healthGuide + ')';
        }
        break;
      case '통증척도':
        if (!treatment.treatmentDetail) break;

        if (treatment?.treatmentDetail?.painScale) {
          detail = '(' + treatment?.treatmentDetail?.painScale + ')';
        }
        break;
      case '침상안정':
        if (!treatment.treatmentDetail) break;

        if (
          treatment?.treatmentDetail?.bedRestStartTime &&
          treatment?.treatmentDetail?.bedRestEndTime
        ) {
          detail =
            '(' +
            treatment?.treatmentDetail?.bedRestStartTime +
            ' - ' +
            treatment?.treatmentDetail?.bedRestEndTime +
            ')';
        }
        break;
      case 'V/S측정':
        if (!treatment.treatmentDetail) break;

        detail = '(';
        if (treatment?.treatmentDetail?.tTemperature) {
          // T 체온
          detail += treatment?.treatmentDetail?.tTemperature + ', ';
        }

        if (
          // BP 혈압
          treatment?.treatmentDetail?.bpShrink &&
          treatment?.treatmentDetail?.bpRelax
        ) {
          detail +=
            treatment?.treatmentDetail?.bpShrink +
            '/' +
            treatment?.treatmentDetail?.bpRelax +
            ', ';
        }

        if (treatment?.treatmentDetail?.pPressure) {
          // P 맥박
          detail += treatment?.treatmentDetail?.pPressure + ', ';
        }

        if (treatment?.treatmentDetail?.breath) {
          // R 호흡
          detail += treatment?.treatmentDetail?.breath + ', ';
        }

        detail = detail.trim(); // 마지막 공백 제거
        if (detail.endsWith(',')) {
          // 마지막 콤마 제거
          detail = detail.slice(0, -1);
        }
        detail += ')';

        break;
      default:
        return treatment?.treatment;
    }

    return treatment?.treatment + detail;
  };

  const [editingTag, setEditingTag] = useState<{
    mid: number;
    type: 'symptom' | 'treatment';
    id: number;
    value: string;
  } | null>(null);

  const handleModifySymptom = ({
    mid,
    symptomLogOid,
    value,
  }: {
    mid: number;
    symptomLogOid: number;
    value: string;
  }) => {
    patchSymptomLogOidContent(
      { symptomLogOid, symptom: value },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            setRows((prev) =>
              prev.map((row) =>
                row.mid === mid
                  ? {
                      ...row,
                      symptomList: row.symptomList.map((sym) =>
                        sym.symptomLogOid === symptomLogOid
                          ? {
                              ...sym,
                              name: value, // ✅ 서버 필드명이 name 이면 name 으로 교체
                            }
                          : sym,
                      ),
                    }
                  : row,
              ),
            );
          }
        },
      },
    );
  };

  const handleModifyTreatment = ({
    mid,
    treatmentLogOid,
    value,
  }: {
    mid: number;
    treatmentLogOid: number;
    value: string;
  }) => {
    patchTreatmentLogOidContent(
      { treatmentLogOid, treatment: value },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            setRows((prev) =>
              prev.map((row) =>
                row.mid === mid
                  ? {
                      ...row,
                      treatmentList: row.treatmentList.map((treat) =>
                        treat.treatmentLogOid === treatmentLogOid
                          ? {
                              ...treat,
                              treatment: value, // 또는 treatment / treatmentDetail 가공
                            }
                          : treat,
                      ),
                    }
                  : row,
              ),
            );
          }
        },
      },
    );
  };

  const SymptomTreatmentInput = React.memo(
    ({
      id,
      value,
      onSave,
      maxWidth,
    }: {
      id: number;
      value: string;
      onSave: (value: string) => void;
      maxWidth: number;
    }) => {
      const [localValue, setLocalValue] = useState(value);
      const textareaRef = useRef<HTMLTextAreaElement | null>(null);
      const spanRef = useRef<HTMLSpanElement | null>(null);

      useEffect(() => {
        setLocalValue(value);
      }, [id]);

      const resize = () => {
        const el = textareaRef.current;
        if (!el) return;
        el.style.height = '0px';
        el.style.height = el.scrollHeight + 'px';
      };

      // ✅ 수정: 실제 td 폭을 측정해서 상한으로 사용
      const [cellWidth, setCellWidth] = useState(maxWidth);

      useLayoutEffect(() => {
        // textarea의 가장 가까운 td를 찾아 실제 폭 측정
        const td = textareaRef.current?.closest('td');
        if (td) {
          setCellWidth(td.clientWidth - 10); // padding 여유분
        }
      }, []);

      const [width, setWidth] = useState(maxWidth);

      useLayoutEffect(() => {
        if (spanRef.current) {
          const measured = spanRef.current.offsetWidth + 20;
          // ✅ cellWidth로 제한 (테이블 전체가 아닌 셀 기준)
          setWidth(Math.min(measured, cellWidth));
        }
      }, [localValue, cellWidth]);

      useLayoutEffect(() => {
        resize();
      }, [localValue, width]);

      return (
        <>
          <span
            ref={spanRef}
            className='p-3px'
            style={{
              position: 'absolute',
              visibility: 'hidden',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              fontSize: '14px',
              fontFamily: 'inherit',
              padding: '0',
              maxWidth: `${cellWidth}px`, // ✅ 셀 폭 기준
            }}
          >
            {localValue || ''}
          </span>

          <textarea
            ref={textareaRef}
            autoFocus
            className='my_input p-3px'
            value={localValue}
            onChange={(e) => setLocalValue(e.target.value)}
            onBlur={() => onSave(localValue)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onSave(localValue);
            }}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            style={{
              minHeight: '23px',
              resize: 'none',
              overflow: 'hidden',
              width: Math.min(Math.max(20, width), cellWidth), // ✅ cellWidth 기준
              maxWidth: '100%', // ✅ td 넘지 않도록
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
            maxLength={1000}
          />
        </>
      );
    },
  );

  const [tableWidth, setTableWidth] = useState(0);

  useEffect(() => {
    if (!tableRef.current) return;

    const observer = new ResizeObserver(([entry]) => {
      setTableWidth(entry.contentRect.width);
    });

    observer.observe(tableRef.current);

    return () => observer.disconnect();
  }, []);

  // 🚨🚨🚨 최적화를 위해 테이블 행을 별도 컴포넌트로 분리
  const TableRow = React.memo(
    ({
      row,
      index,
      tableWidth,
    }: {
      row: Row;
      index: number;
      tableWidth: number;
    }) => {
      // const row = useMemo(
      //   () => rows.find((r) => r.mid === rowMid),
      //   [rows, rowMid],
      // );

      const symptomWidth = tableWidth * 0.25; // 예시
      const treatmentWidth = tableWidth * 0.38; // 예시

      const [editData, setEditData] = useState<string>('');

      const [editingCell, setEditingCell] = useState<{
        mid: number;
        field: string;
      } | null>(null);
      const [tempValue, setTempValue] = useState<string>('');
      // 저장 함수 (입력 후 blur 또는 Enter 시 호출)

      const [questionnaire, setQuestionnaire] = useState<number | null>(null);

      const { data: getAdminMedicalSurveyForm } = useGetAdminMedicalSurvey(
        Number(school?.oid),
        questionnaire,
      );

      if (!row) return null;
      const handleSave = (item: Row, field: string) => {
        setEditingCell(null);
        handleUpdateRowField(
          item,
          field,
          (field === 'treater' ? tempValue : toHHmm(tempValue)) || '',
        ); // 실제 저장 함수 (API 요청 등)
      };

      const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let val = e.target.value;

        // 숫자만 남기기
        val = val.replace(/\D/g, '');

        // 최대 4자리 제한
        if (val.length > 4) val = val.slice(0, 4);

        let hours = val.slice(0, 2); // 앞 2자리
        let minutes = val.slice(2, 4); // 뒤 2자리

        // 범위 체크
        if (hours) {
          let h = Number(hours);
          if (h > 23) h = 23;
          hours = h.toString().padStart(hours.length, '0'); // 입력한 길이 유지
        }

        if (minutes) {
          let m = Number(minutes);
          if (m > 59) m = 59;
          minutes = m.toString().padStart(minutes.length, '0'); // 입력한 길이 유지
        }

        // 자동 콜론은 마지막에 붙일 수도 있고, 입력 상태 그대로 유지
        const formatted = hours + (minutes ? ':' + minutes : '');

        setTempValue(formatted);
      };

      const handleUpdateRowField = (
        item: Row,
        field: string,
        value: string,
      ) => {
        setTempValue('');
        postDiaryLog(
          {
            data: {
              ...defaultPostDiaryLogApiForm,
              ...item,
              [field]: value,
              schoolOid: Number(school?.oid),
              diaryOid: diaryOid,
              memberOid: Number(jwt?.['1004IlgUserOid']),
              entryTime: field === 'ltime' ? value : item.ltime,
              type:
                field === 'ltime'
                  ? 'ENTRY_TIME_UPDATE'
                  : field === 'exitTime'
                    ? 'EXIT_TIME_UPDATE'
                    : 'TREATER_UPDATE',
            },
            modify: true,
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                setRows((prev) =>
                  prev.map((r) =>
                    r.mid === item.mid
                      ? {
                          ...r,
                          [field]:
                            field === 'ltime' || field === 'exitTime'
                              ? `${value}` // time input은 HH:mm 이므로 HH:mm:ss 형태로 변환
                              : value,
                        }
                      : r,
                  ),
                );
              }
            },
          },
        );
      };

      const hasHover = window.matchMedia('(hover: hover)').matches;

      return (
        <>
          <tr
            className={selectRow === row.mid ? 'border-black' : ''}
            style={{
              backgroundColor: selectRow === row.mid ? '#EBF2FF' : undefined,
            }}
            data-row={row.mid}
            onClickCapture={(e) => {
              if (!confirmNonTodayEditOnce()) {
                pendingClickTargetRef.current = e.target;
                e.preventDefault();
                e.stopPropagation();
              }
            }}
          >
            <td>
              <input
                type='checkbox'
                className='my_checkbox'
                checked={row.selected || false}
                onChange={() => toggleRowSelect(row.mid)}
              />
            </td>
            <td className='p-0px'>{index + 1}</td>
            {/** ✅ 학년 / 반 */}
            <td
              className='pointer'
              onClick={(e) => handleOpenPopup('select1', e, row)}
            >
              {row?.flag === 'S'
                ? row.grade + '-' + row.className
                : row?.category === 'T'
                  ? '교원'
                  : row?.category === 'E'
                    ? '직원'
                    : row?.flag === 'ES'
                      ? '외부학생'
                      : row?.flag === 'EP'
                        ? '기타외부인'
                        : ''}
            </td>
            {/** ✅ 이름 / 성별 */}
            <td
              className='pointer'
              title={row.name.length >= 4 ? row.name : ''}
              onClick={(e) => {
                if (row.flag === '') {
                  handleNotFoundSelect('학년 / 반');
                  return;
                }
                setVisible(false);
                handleOpenPopup('select2', e, row);
              }}
            >
              <div className='flex_row_center'>
                {row.specialYn === 'Y' && row.tocareYn === 'N' && (
                  <span
                    className='mark1'
                    onMouseEnter={(e) => {
                      if (!hasHover) return;
                      // hide 예약이 있으면 즉시 취소
                      if (hideRafRef.current) {
                        cancelAnimationFrame(hideRafRef.current);
                        hideRafRef.current = null;
                      }

                      hoverRef.current = {
                        rect: e.currentTarget.getBoundingClientRect(),
                        data: {
                          patient: {
                            healthMemo: row.healthMemo,
                            caution: row.caution,
                          },
                        },
                      };

                      setVisible(true);
                    }}
                    onMouseLeave={() => {
                      hideRafRef.current = requestAnimationFrame(() => {
                        setVisible(false);
                      });
                    }}
                  />
                )}

                {row.specialYn === 'N' && row.tocareYn === 'Y' && (
                  <span
                    className='mark2'
                    onMouseEnter={(e) => {
                      if (!hasHover) return;
                      // hide 예약이 있으면 즉시 취소
                      if (hideRafRef.current) {
                        cancelAnimationFrame(hideRafRef.current);
                        hideRafRef.current = null;
                      }

                      hoverRef.current = {
                        rect: e.currentTarget.getBoundingClientRect(),
                        data: {
                          patient: {
                            healthMemo: row.healthMemo,
                            caution: row.caution,
                          },
                        },
                      };

                      setVisible(true);
                    }}
                    onMouseLeave={() => {
                      hideRafRef.current = requestAnimationFrame(() => {
                        setVisible(false);
                      });
                    }}
                  />
                )}

                {row.specialYn === 'Y' && row.tocareYn === 'Y' && (
                  <span
                    className='mark3'
                    onMouseEnter={(e) => {
                      if (!hasHover) return;
                      // hide 예약이 있으면 즉시 취소
                      if (hideRafRef.current) {
                        cancelAnimationFrame(hideRafRef.current);
                        hideRafRef.current = null;
                      }

                      hoverRef.current = {
                        rect: e.currentTarget.getBoundingClientRect(),
                        data: {
                          patient: {
                            healthMemo: row.healthMemo,
                            caution: row.caution,
                          },
                        },
                      };

                      setVisible(true);
                    }}
                    onMouseLeave={() => {
                      hideRafRef.current = requestAnimationFrame(() => {
                        setVisible(false);
                      });
                    }}
                  />
                )}
                {/* {row.stdNo && row.stdNo + '. '} */}
                <div
                  onMouseEnter={(e) => {
                    setVisible(false);
                  }}
                  onMouseLeave={() => {
                    hideRafRef.current = requestAnimationFrame(() => {
                      setVisible(false);
                    });
                  }}
                >
                  {row.name
                    ? row.name.length > 3
                      ? row.name.slice(0, 3) + '...'
                      : row.name
                    : ''}
                  {row.name || row.gender ? '/' : ''}
                  {row.diaryLogOid &&
                    (row.gender === 'M'
                      ? '남'
                      : row.gender === 'F'
                        ? '여'
                        : '-')}
                </div>
              </div>
            </td>
            {/** ✅ 이력 */}
            <td>
              {row.diaryLogOid && (
                <button
                  className='btn_icon'
                  onClick={(e) => {
                    if (sessionStorage.getItem('popup1')) {
                      sessionStorage.setItem('popup2', '600');
                      handleOpenPopup('healthRecord', e, row);
                      return;
                    }
                    sessionStorage.setItem('popup2', '500');
                    handleOpenPopup('healthRecord', e, row);
                  }}
                >
                  <img
                    alt='icon'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/table-history-icon.svg`}
                  />
                </button>
              )}
            </td>
            {/** ✅ 증상 */}
            <td
              className='t-left pointer'
              onClick={(e) => {
                if (!row.diaryLogOid) {
                  handleNotFoundSelect('학생(교직원)');
                  return;
                }
                handleOpenPopup('select3', e, row);
              }}
            >
              {/* 예시 데이터
                  <div className='flex_row_center_wrap'>
                  <button className='write_btn mr-8px' />
                  <span className='add_text'>
                    빈혈의심
                    <button className='delete_icon' />
                  </span>
                  <span className='add_text'>
                    저림증상
                    <button className='delete_icon' />
                  </span>
                </div>
                  * */}
              <div className='flex_row_center_wrap'>
                {questionnaire && (
                  <QuestionnairePopup
                    getAdminMedicalSurveyForm={getAdminMedicalSurveyForm}
                    basicData={{
                      oid: row.diaryLogOid || 1,
                      state: 1,
                      patient: {
                        schoolType: '',
                        grade: row.grade,
                        classNumber: row.className,
                        patientNumber: row.stdNo,
                        patientType: row.flag,
                        name: row.name,
                        gender: row.gender,
                        tocareYn: row.tocareYn,
                        specialYn: row.specialYn,
                        healthMemo: row.healthMemo || '',
                        caution: row.caution || '',
                        department: '',
                        workerType: '',
                        patientOid: row.patientOid || 1,
                      },
                    }}
                    id={row.medicalSurveyOid}
                    onClose={() => {
                      setQuestionnaire(null);
                    }}
                  />
                )}
                {row?.medicalSurveyOid && (
                  <button
                    className='write_btn mr-8px'
                    onMouseEnter={(e) => {
                      e.stopPropagation();
                      setQuestionnaire(1);
                    }}
                    onMouseLeave={(e) => {
                      e.stopPropagation();
                      setQuestionnaire(null);
                    }}
                    // onClick={(e) => {
                    //   e.stopPropagation();
                    //   setQuestionnaire(1);
                    // }}
                  />
                )}
                {row.symptomList?.map((sym, idx) => {
                  const fullText = sym.name ?? '';

                  // const isLong = fullText.length > 40;
                  // const displayText = isLong
                  //   ? fullText.slice(0, 40) + '...'
                  //   : fullText;

                  const isEditing =
                    editingTag?.mid === row.mid &&
                    editingTag.type === 'symptom' &&
                    editingTag.id === sym.symptomLogOid;

                  return (
                    <span
                      key={`${row.mid}-${sym.symptomLogOid}`}
                      className={`add_text ${sym?.symptomHandwritingYn === 'Y' ? 'font-color-18afba' : ''}`}
                      title={fullText}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (sym?.symptomHandwritingYn === 'Y') {
                          setEditingTag({
                            mid: row.mid,
                            type: 'symptom',
                            id: sym.symptomLogOid,
                            value: sym.name ?? '',
                          });
                          setEditData(sym.name ?? '');
                          setTempValue(sym.name ?? '');
                        }
                      }}
                    >
                      {isEditing ? (
                        <SymptomTreatmentInput
                          id={sym.symptomLogOid}
                          value={sym.name ?? ''}
                          onSave={(val) => {
                            setEditingTag(null);

                            handleModifySymptom({
                              mid: row.mid,
                              symptomLogOid: sym.symptomLogOid,
                              value: val.trim() === '' ? (sym.name ?? '') : val,
                            });
                          }}
                          maxWidth={symptomWidth}
                        />
                      ) : (
                        fullText
                      )}

                      <button
                        className='delete_icon'
                        onClick={(e) => {
                          e.stopPropagation();
                          if (
                            row?.treatmentList?.length > 0 &&
                            row?.symptomList?.length === 1
                          ) {
                            handleModal({
                              isOpen: true,
                              title: '증상 삭제',
                              contents:
                                '처치 및 처방만 존재할 수 없습니다.\n 처치 및 처방을 지운 뒤 다시 시도해주세요.',
                              type: 'alert',
                            });
                            return;
                          }
                          deleteSymptom(row.mid, sym.symptomLogOid);
                        }}
                      />
                    </span>
                  );
                })}
              </div>
            </td>
            {/** ✅ 처치 및 처방 */}
            <td
              className='t-left pointer'
              onClick={(e) => {
                if (row.symptomList?.length === 0) {
                  handleNotFoundSelect('증상');
                  return;
                }
                handleOpenPopup('select4', e, row);
              }}
            >
              {/*
                  <div className='flex_row_center_wrap'>
                  <span className='add_text'>
                    보건지도
                    <button className='delete_icon' />
                    <button className='pill_icon' />
                  </span>
                  <span className='add_text'>
                    침상안정
                    <button className='delete_icon' />
                    <button className='pill_icon' />
                  </span>
                </div>
                  * */}
              {row.treatmentList?.map((pre, idx) => {
                const isEditing =
                  editingTag?.mid === row.mid &&
                  editingTag.type === 'treatment' &&
                  editingTag.id === pre.treatmentLogOid;

                return (
                  <>
                    <span
                      key={idx}
                      className={`add_text ${pre?.treatmentHandwritingYn === 'Y' ? 'font-color-18afba' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (pre?.treatmentHandwritingYn === 'Y') {
                          setEditingTag({
                            mid: row.mid,
                            type: 'treatment',
                            id: pre.treatmentLogOid,
                            value: pre.treatment,
                          });
                          setEditData(pre.treatment);
                          setTempValue(pre.treatment);
                        }
                      }}
                    >
                      {isEditing ? (
                        // <input
                        //   autoFocus
                        //   value={editData === '' ? editingTag.value : editData}
                        //   className='my_input w-350px h-23px'
                        //   onChange={(e) => {
                        //     setTempValue(e.target.value);
                        //   }}
                        //   onBlur={() => {
                        //     if (!editingTag) return;

                        //     const finalValue =
                        //       tempValue.trim() === ''
                        //         ? editingTag.value
                        //         : tempValue;

                        //     setEditingTag(null);

                        //     handleModifyTreatment({
                        //       mid: row.mid,
                        //       treatmentLogOid: pre.treatmentLogOid,
                        //       value: finalValue,
                        //     });
                        //   }}
                        //   onKeyDown={(e) => {
                        //     if (e.key === 'Enter') {
                        //       const finalValue =
                        //         tempValue.trim() === ''
                        //           ? editingTag.value
                        //           : tempValue;
                        //       setEditingTag(null);
                        //       handleModifyTreatment({
                        //         mid: row.mid,
                        //         treatmentLogOid: pre.treatmentLogOid,
                        //         value: finalValue,
                        //       });
                        //     }
                        //   }}
                        // />
                        <SymptomTreatmentInput
                          id={pre.treatmentLogOid}
                          value={pre.treatment ?? ''}
                          onSave={(val) => {
                            setEditingTag(null);

                            handleModifyTreatment({
                              mid: row.mid,
                              treatmentLogOid: pre.treatmentLogOid,
                              value:
                                val.trim() === '' ? (pre.treatment ?? '') : val,
                            });
                          }}
                          maxWidth={treatmentWidth}
                        />
                      ) : (
                        pre.treatment
                      )}
                      {pre.medicineOid && (
                        <button
                          className='pill_icon mlr-3px'
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDetailMedicine(Number(pre.medicineOid));
                          }}
                        />
                      )}
                      <button
                        className='delete_icon'
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteTreatment(row.mid, pre.treatmentLogOid);
                        }}
                      />
                    </span>
                  </>
                );
              })}
            </td>
            {/** ✅ AI 처방 아이콘 1차 배포 땐 숨김처리 */}
            {import.meta.env.VITE_MODE !== 'production' && (
              <td>
                <button
                  className='btn_icon'
                  onClick={() => {
                    if (row?.symptomList?.length === 0) {
                      handleModal({
                        isOpen: true,
                        title: 'AI 처방',
                        contents: '증상을 입력해야 AI 처방이 가능합니다.',
                        type: 'alert',
                      });
                      return;
                    }
                    handleAiRecommend(row);
                  }}
                >
                  <img
                    alt='icon'
                    // src={`${import.meta.env.VITE_URL_PATH}/assets/icons/ai-icon-active.svg`}
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/ai-icon-default.svg`}
                  />
                </button>
              </td>
            )}

            {/** ✅ 맞춤 처방 아이콘 */}
            <td>
              <button
                className='btn_icon'
                onClick={() => {
                  if (
                    row?.treatmentList?.length === 0 ||
                    row?.symptomList?.length === 0
                  ) {
                    handleNotFoundSelect('증상과 처치 및 처방');
                    return;
                  }
                  handleCustomPrescription(row);
                }}
              >
                <img
                  alt='icon'
                  // src={`${import.meta.env.VITE_URL_PATH}/assets/icons/recipe-icon-active.svg`}
                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/recipe-icon-${isCustomPrescriptionActive(row) ? 'active' : 'default'}.svg`}
                />
              </button>
            </td>
            {/** ✅ 입실 */}
            <td
              onClick={() => {
                if (!row.diaryLogOid) {
                  handleNotFoundSelect('학생(교직원)');
                  return;
                }
                if (!checkInView) return;
                setEditingCell({ mid: row.mid, field: 'ltime' });
                // setTempValue(row.ltime ? formatTime(row.ltime) : '');
                setTempValue(row.ltime ? `${row.ltime}` : '');
              }}
            >
              {editingCell?.mid === row.mid && editingCell.field === 'ltime' ? (
                <input
                  autoFocus
                  type='text'
                  value={tempValue}
                  // onChange={handleTimeChange} -> 기존에 로직 일단 홀딩
                  onChange={(e) => setTempValue(e.target.value)}
                  onBlur={() => handleSave(row, 'ltime')} // 또는 'exitTime'
                  onKeyDown={(e) =>
                    e.key === 'Enter' && handleSave(row, 'ltime')
                  }
                  maxLength={5} // HH:mm 형태로 최대 5자리
                  style={{ width: '90%' }}
                />
              ) : checkInView && row.ltime ? (
                // formatTime(row.ltime)
                row.ltime
              ) : (
                ''
              )}
            </td>
            {/* <td>{checkInView && row.ltime ? formatTime(row.ltime) : ''}</td> */}
            {/** ✅ 퇴실 */}
            {getAdminProgramManagement?.exitTimeYn === 'Y' && (
              <td
                onClick={() => {
                  if (!row.diaryLogOid) {
                    handleNotFoundSelect('학생(교직원)');
                    return;
                  }
                  if (!checkOutView) return;
                  setEditingCell({ mid: row.mid, field: 'exitTime' });
                  // setTempValue(row.exitTime ? formatTime(row.exitTime) : '');
                  setTempValue(row.exitTime ? `${row.exitTime}` : '');
                }}
              >
                {editingCell?.mid === row.mid &&
                editingCell.field === 'exitTime' ? (
                  <input
                    autoFocus
                    type='text'
                    value={tempValue}
                    // onChange={handleTimeChange} -> 기존에 로직 일단 홀딩
                    onChange={(e) => setTempValue(e.target.value)}
                    onBlur={() => handleSave(row, 'exitTime')}
                    onKeyDown={(e) =>
                      e.key === 'Enter' && handleSave(row, 'exitTime')
                    }
                    maxLength={5} // HH:mm 형태로 최대 5자리
                    style={{ width: '90%' }}
                  />
                ) : checkOutView && row.exitTime ? (
                  // formatTime(row.exitTime)
                  row.exitTime
                ) : (
                  ''
                )}
              </td>
            )}
            <td>
              <button
                className='btn_icon'
                onClick={(e) => {
                  if (!row.diaryLogOid) {
                    handleNotFoundSelect('학생(교직원)');
                    return;
                  }
                  handleOpenPopup('picture', e, row);
                }}
              >
                <img
                  alt='icon'
                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-${row?.imageList?.length > 0 ? 'active' : 'default'}.svg`}
                />
              </button>
            </td>
            {/** ✅ 처치자 */}
            <td
              onClick={() => {
                if (!row.diaryLogOid) {
                  handleNotFoundSelect('학생(교직원)');
                  return;
                }
                setEditingCell({ mid: row.mid, field: 'treater' });
                setTempValue(row.treater || '');
              }}
              title={row?.treater?.length >= 4 ? row?.treater : ''}
            >
              {editingCell?.mid === row.mid &&
              editingCell.field === 'treater' ? (
                <input
                  autoFocus
                  type='text'
                  value={tempValue}
                  onChange={(e) => setTempValue(e.target.value)}
                  onBlur={() => handleSave(row, 'treater')}
                  onKeyDown={(e) =>
                    e.key === 'Enter' && handleSave(row, 'treater')
                  }
                  style={{ width: '95%' }}
                />
              ) : row.treater ? (
                maskName(row.treater)
              ) : (
                ''
              )}
            </td>
            {/* <td>
                  {row?.treater
                    ? row.treater.length >= 4
                      ? `${row.treater[0]}*${row.treater[row.treater.length - 1]}`
                      : row.treater
                    : ''}
                </td> */}
          </tr>
        </>
      );
    },
  );

  const hoverRef = useRef<any>(null);
  const hideRafRef = useRef<number | null>(null);
  const [visible, setVisible] = useState(false);

  return (
    <>
      <div
        className='hover-wrapper'
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{ position: 'relative' }}
      >
        {hover && (
          <div
            className='tooltip_wrap'
            style={{
              position: 'absolute',
              top: '-20px',
              right: '10%',
            }}
          >
            <p className='t-center'>
              맞춤처방 입력란에 등록 처방이 자동 표시되어
              <br />
              한번의 클릭으로 빠르게 입력 가능합니다.
            </p>
          </div>
        )}
      </div>

      <div
        className='hover-wrapper'
        onMouseEnter={() => setHover2(true)}
        onMouseLeave={() => setHover2(false)}
        style={{ position: 'relative' }}
      >
        {hover2 && (
          <div
            className='tooltip_wrap'
            style={{
              position: 'absolute',
              top: '0px',
              right: '0%',
            }}
          >
            <p className='text-center'>
              {Object.keys(treaterStats)?.length > 0 ? (
                Object.entries(treaterStats).map(([name, count]) => (
                  <>
                    {name ?? ''} {count}명
                    <br />
                  </>
                ))
              ) : (
                <>담당자 데이터가 없습니다.</>
              )}
            </p>
          </div>
        )}

        {visible &&
          !popups?.select2?.show &&
          (hoverRef?.current?.data?.patient?.healthMemo ||
            hoverRef?.current?.data?.patient?.caution) && (
            <div
              className='tooltip_wrap detail'
              style={{
                position: 'fixed',
                top: hoverRef.current.rect.top - 10,
                left: hoverRef.current.rect.right + 85,
                zIndex: 1000,
              }}
            >
              {hoverRef?.current?.data?.patient?.healthMemo && (
                <div
                  className={`tooltip_content_sec ${
                    !hoverRef?.current?.data?.patient?.caution
                      ? 'single-item'
                      : ''
                  }`}
                >
                  <h5>건강상태</h5>
                  <ul>
                    <li>{hoverRef.current.data.patient.healthMemo}</li>
                  </ul>
                </div>
              )}
              {hoverRef?.current?.data?.patient?.caution && (
                <div className='tooltip_content_sec'>
                  <h5>주의사항</h5>
                  <ul>
                    <li>{hoverRef.current.data.patient.caution}</li>
                  </ul>
                </div>
              )}
            </div>
          )}
      </div>

      {isModalOpen && (
        <AddStudentModal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
        />
      )}

      {/** 진료 이력 팝업 */}
      {popups.healthRecord.show && popups.healthRecord.position && (
        <HealthUtilizationRecordPopup
          onClose={() => handleClosePopup('healthRecord')}
          patientOid={popups.healthRecord.data?.patientOid ?? 0}
          target={popups.healthRecord.data?.flag ?? ''}
          rows={rows}
          callOid={selectRow ?? 0}
          zIndex={Number(sessionStorage.getItem('popup2'))}
          type={'popup2'}
          year={Number(yearChanging(getDiary.date))}
        />
      )}
      {/** 사진 첨부 팝업 */}
      {popups.picture.show && popups.picture.position && (
        <PictureUploadPopup
          onClose={() => handleClosePopup('picture')}
          position={popups.picture.position}
          data={popups.picture.data || {}}
          setRows={setRows}
        />
      )}

      {/** 행 선택지 1,2,3,4 */}
      {popups.select1.show && popups.select1.position && (
        <Select1
          onClose={(mode, rowId) => {
            handleClosePopup('select1', mode);

            if (mode === 1 && rowId !== undefined) {
              setSelectRow(Number(rowId));
            }
          }}
          position={popups.select1.position}
          data={popups.select1.data || {}}
          list={getSchoolSchoolOidAffiliation}
          onSelect={handleRowUpdate}
        />
      )}
      {popups.select2.show && popups.select2.position && (
        <Select2
          onClose={() => handleClosePopup('select2')}
          position={popups.select2.position}
          data={popups.select2.data || {}}
          onSelect={handleRowUpdate}
          schoolSub={schoolSub}
          date={
            yearChanging(date) ?? yearChanging(dayjs().format('YYYY-MM-DD'))
          }
          selectRow={selectRow}
          setRows={setRows}
        />
      )}
      {popups.select3.show && popups.select3.position && (
        <Select3
          onClose={(mode, rowId) => {
            handleClosePopup('select3');
            if (mode === 1 && rowId !== undefined) {
              setSelectRow(Number(rowId));
            }
          }}
          position={popups.select3.position}
          data={popups.select3.data || {}}
          onSelect={handleRowUpdate}
          setRows={setRows}
        />
      )}
      {popups.select3Detail.show && popups.select3Detail.position && (
        <Select3Detail
          onClose={({
            mode,
            pos,
          }: {
            mode: number;
            pos: { x: number; y: number };
          }) => {
            // mode 1 => 이전으로 가기, mode 2 => 정상 선택
            if (mode === 1) {
              openPopup(
                'select3',
                {
                  x: pos.x,
                  y: pos.y,
                },
                { ...popups.select3Detail.data },
              );
            }
            handleClosePopup('select3Detail');
            setRows((prev) =>
              prev.map((row) =>
                row.mid === popups.select3Detail.data?.mid
                  ? { ...row, symptomCategory: null }
                  : row,
              ),
            );
          }}
          position={popups.select3Detail.position}
          data={popups.select3Detail.data || {}}
          setRows={setRows}
          bodyMode={getAdminProgramManagement?.bodyMapYn !== 'Y' ? false : true}
        />
      )}
      {popups.select4.show && popups.select4.position && (
        <Select4
          onClose={() => handleClosePopup('select4')}
          position={popups.select4.position}
          data={popups.select4.data || {}}
          setRows={setRows}
        />
      )}

      <div className='sec_header mb-13px print-area'>
        <h3 className='title f-18px'>처치 및 처방</h3>
        <div className='sec_header_right'>
          <div className='font_size_btns w-110px'>
            <span>글자크기</span>
            <button
              onClick={() => setFontSize((prev) => Math.min(prev + 1, 16))}
              disabled={fontSize >= 16}
            >
              +
            </button>
            <button
              onClick={() => setFontSize((prev) => Math.max(prev - 1, 13))}
              disabled={fontSize <= 13}
            >
              -
            </button>
          </div>
          <button className='excel' onClick={handleExcelDownload}>
            엑셀 다운로드
          </button>
          <button className='line' onClick={handlePrint}>
            인쇄
          </button>
          <div className='auto_save pointer' onClick={handleReloadData}>
            자동저장중
          </div>
        </div>
      </div>
      <div className='my_table_wrap print-area' ref={tableRef}>
        <ScrollToRowWrapper
          rowId={lastUpdatedRow}
          scrollContainerRef={tableRef}
        >
          <table className='my_table basic_table even'>
            <colgroup>
              <col style={{ width: '30px' }} />
              <col style={{ width: '35px' }} />
              <col style={{ width: '80px' }} />
              <col style={{ width: '110px' }} />
              <col style={{ width: '40px' }} />
              <col style={{ width: '40%' }} />
              <col style={{ width: '60%' }} />
              {import.meta.env.VITE_MODE !== 'production' && (
                <col style={{ width: '30px' }} />
              )}
              <col style={{ width: '47.5px' }} />
              <col style={{ width: '60px' }} />
              <col style={{ width: '60px' }} />
              {getAdminProgramManagement?.exitTimeYn === 'Y' && (
                <col style={{ width: '30px' }} />
              )}
              <col style={{ width: '60px' }} />
            </colgroup>
            <thead>
              <tr className={`ft-14px`}>
                <th>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    checked={
                      rows?.length > 0 && rows?.every((row) => row.selected)
                    }
                    onChange={toggleSelectAll}
                  />
                </th>
                <th
                  className={getSortClass('no')}
                  onClick={() => toggleSort('no')}
                >
                  <span>No</span>
                </th>
                <th
                  className={getSortClass('grade')}
                  onClick={() => toggleSort('grade')}
                >
                  <span>학년/반</span>
                </th>
                <th
                  className={getSortClass('name')}
                  onClick={() => toggleSort('name')}
                >
                  <span>이름/성별</span>
                </th>
                <th className='ft-14px'>이력</th>
                <th>증상</th>
                <th>처치 및 처방</th>
                {import.meta.env.VITE_MODE !== 'production' && (
                  <th
                    className='ai-th'
                    style={{
                      verticalAlign: 'text-top',
                      paddingTop: '3px',
                      lineHeight: '140%',
                    }}
                  >
                    AI
                    <br />
                    처방
                  </th>
                )}
                <th
                  onMouseEnter={() => setHover(true)}
                  onMouseLeave={() => setHover(false)}
                  className='ft-12px'
                >
                  맞춤처방
                  <br />
                  <div className='explain_icon mt-2px' />
                </th>
                <th>
                  입실
                  <br />
                  <ToggleSwitch
                    className='mt-2px'
                    view={checkInView}
                    setView={setCheckInView}
                  />
                </th>
                {getAdminProgramManagement?.exitTimeYn === 'Y' && (
                  <th>
                    퇴실
                    <br />
                    <ToggleSwitch
                      className='mt-2px'
                      view={checkOutView}
                      setView={setCheckOutView}
                    />
                  </th>
                )}
                <th
                  className='ai-th'
                  style={{
                    verticalAlign: 'text-top',
                    paddingTop: '3px',
                    lineHeight: '140%',
                  }}
                >
                  {/* <span>사진</span>
                <span>첨부</span> */}
                  사진
                  <br />
                  첨부
                </th>
                <th
                  onMouseEnter={() => setHover2(true)}
                  onMouseLeave={() => setHover2(false)}
                >
                  처치자
                  <br />
                  <div className='explain_icon mt-2px' />
                </th>
              </tr>
            </thead>
            <tbody className={`ft-${fontSize}px`}>
              {sortedData.map((row, index) => (
                <TableRow row={row} index={index} tableWidth={tableWidth} />
              ))}
            </tbody>
          </table>
        </ScrollToRowWrapper>
      </div>
      <div
        className='my_table_wrap print-area main-diary-print'
        ref={printRef}
        style={{
          position: 'absolute',
          left: '-9999px',
          top: 0,
          visibility: 'hidden',
        }}
      >
        <div
          style={{
            width: '100%',
            padding: '10px 0 20px 0',
            borderBottom: '2px solid #009879',
            marginBottom: '20px',
          }}
        >
          {/* 학교명 + 보건일지 + 날짜 */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '100%',
              fontSize: '22px',
              fontWeight: 700,
              color: '#009879',
            }}
          >
            <span style={{ fontSize: '22px', color: '#009879' }}>
              {school?.schoolName} 보건일지({getDiary?.date})
            </span>
            {/* <span style={{ fontSize: "16px", color: "#333" }}>{getDiary?.date}</span> */}
          </div>

          {/* 행사 정보(메모) */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-start',
              gap: '40px',
              marginTop: '12px',
              fontSize: '15px',
              fontWeight: 500,
              color: '#333',
            }}
          >
            <span>
              {getDiary?.memo1Name} : {getDiary?.memo1 || '-'}
            </span>
            <span>
              {getDiary?.memo2Name} : {getDiary?.memo2 || '-'}
            </span>
          </div>
        </div>
        <table
          className={`my_table basic_table even ${checkOutView && getAdminProgramManagement?.exitTimeYn === 'Y' ? 'has-exit-column' : 'no-exit-column'}`}
          style={{ width: '100%', tableLayout: 'fixed' }}
        >
          <colgroup>
            <col style={{ width: '4%' }} /> {/* No */}
            <col style={{ width: '8%' }} /> {/* 학년/반 */}
            <col style={{ width: '10%' }} /> {/* 이름/성별 */}
            <col style={{ width: checkOutView ? '35%' : '38%' }} /> {/* 증상 */}
            <col style={{ width: checkOutView ? '35%' : '38%' }} />{' '}
            {/* 처치 및 처방 */}
            <col style={{ width: '8%' }} /> {/* 입실 */}
            {checkOutView && <col style={{ width: '8%' }} />} {/* 퇴실 */}
            <col style={{ width: checkOutView ? '10%' : '8%' }} />{' '}
            {/* 처치자 */}
          </colgroup>

          <thead>
            <tr className='ft-14px'>
              <th>No</th>
              <th>학년/반</th>
              <th>이름/성별</th>
              <th>증상</th>
              <th>처치 및 처방</th>
              <th>입실</th>
              {checkOutView &&
                getAdminProgramManagement?.exitTimeYn === 'Y' && <th>퇴실</th>}
              <th>처치자</th>
            </tr>
          </thead>

          <tbody className={`ft-${fontSize}px`}>
            {rows
              .filter(
                (row) =>
                  row.name ||
                  row.symptomList?.length > 0 ||
                  row.treatmentList?.length > 0 ||
                  row.ltime ||
                  row.treater,
              )
              .map((row, index) => (
                <tr key={row.mid}>
                  <td className='p-0px'>{index + 1}</td>

                  {/* 학년/반 */}
                  <td>
                    {row.flag === 'S'
                      ? `${row.grade}-${row.className}`
                      : row.category === 'T'
                        ? '교원'
                        : row.category === 'E'
                          ? '직원'
                          : row.flag === 'ES'
                            ? '외부학생'
                            : row.flag === 'EP'
                              ? '기타외부인'
                              : ''}
                  </td>

                  {/* 이름/성별 */}
                  <td>
                    {/* {row.stdNo && `${row.stdNo}. `} */}
                    {row.name}
                    {row.gender ? '/' : ''}
                    {row.gender === 'M'
                      ? '남'
                      : row.gender === 'F'
                        ? '여'
                        : '기타'}
                  </td>

                  {/* 증상 */}
                  <td className={'print-symptom'}>
                    {row.symptomList?.map((sym) => sym.name).join(', ')}
                  </td>

                  {/* 처치 및 처방 */}
                  <td className={'print-treatment'}>
                    {row.treatmentList?.map((t) => t.treatment).join(', ')}
                  </td>

                  {/* 입실 */}
                  <td>{row.ltime ? row.ltime.slice(0, 5) : ''}</td>

                  {/* 퇴실 */}
                  {checkOutView &&
                    getAdminProgramManagement?.exitTimeYn === 'Y' && (
                      <td>{row.exitTime ? row.exitTime.slice(0, 5) : ''}</td>
                    )}

                  {/* 처치자 */}
                  <td>{maskName(row.treater)}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {/** 혹시 몰라 주석처리 이후 필요하면 해제 */}
      {/* <div className='table_row_add_sec'>
          <span>
            하단에
            <div className='add_btns_wrap'>
              <button onClick={() => handleChangeCount(-1)}>-</button>
              <input
                type='number'
                value={addCount}
                onChange={(e) => {
                  let value = Number(e.target.value);

                  // 숫자가 아니거나 1보다 작으면 1로 고정
                  if (isNaN(value) || value < 1) {
                    value = 1;
                  }

                  // 50보다 크면 50으로 제한
                  if (value > 100) {
                    value = 100;
                  }

                  setAddCount(value);
                }}
                min={1}
                max={100}
                onBlur={(e) => {
                  // 빈값으로 포커스아웃될 때도 1로 복원
                  if (!e.target.value) setAddCount(1);
                }}
              />
              <button onClick={() => handleChangeCount(1)}>+</button>
            </div>
            개씩 행을 추가합니다.
          </span>
          <button
            className={`color1 ${rows.length >= MAX_ROWS ? 'disabled' : ''}`}
            onClick={handleAddRows}
          >
            + 추가
          </button>
        </div> */}

      <div className='contents_bottom_wrap'>
        <TotalBtn
          btnText='선택 삭제'
          className='line2 w-92px h-38px'
          onClick={handleRowDelete}
        />
        <div className='bottom_right_wrap'>
          <TotalBtn
            btnText='일지 복사'
            className='line2 w-92px h-38px'
            onClick={handleCopyJournal}
          />
          <TotalBtn
            btnText='실행 취소'
            className='line2 w-92px h-38px'
            onClick={handleStartCancel}
          />
          <TotalBtn
            btnText='학생추가'
            className='color1 h-38px'
            onClick={() => setIsModalOpen(true)}
          />
        </div>
      </div>
    </>
  );
};

export default TabContainer;
