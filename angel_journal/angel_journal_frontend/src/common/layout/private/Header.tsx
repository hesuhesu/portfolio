import { useAtom, useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef, useState } from 'react';
import Select from 'react-select';
import { useHeartbeat } from '../../../hooks/member/useHeartbeat';
import { useMemberSignOut } from '../../../hooks/member/usePostMemberSignOut';
import { usePostMyTreatmentPage } from '../../../hooks/my-treatment/usePostMyTreatmentPage';
import { usePatchExternalPerson } from '../../../hooks/external-person/usePatchExternalPerson';
import { usePostExternalPersonAll } from '../../../hooks/external-person/usePostExternalPersonAll';
import { usePatchStudent } from '../../../hooks/student/usePatchStudent';
import { usePostStudent } from '../../../hooks/student/usePostStudent';
import { usePostSymptom } from '../../../hooks/symptom/usePostSymptom';
import { usePatchWorker } from '../../../hooks/worker/usePatchWorker';
import { usePostWorker } from '../../../hooks/worker/usePostWorker';
import {
  defaultPatchStudentApiForm,
  defaultPostStudentApiForm,
} from '../../../interface/student';
import { GetSymptomAllFormList } from '../../../interface/symptom-log';
import { useFilterParams } from '../../hooks/useFilterParams';
import useGoToNavigation from '../../hooks/useGoToNavigation';
import { useModal } from '../../hooks/useModal';
import { useResetData } from '../../hooks/useResetData';
import {
  basicTab1Boolean,
  basicTab1Data,
  basicTab2Boolean,
  basicTab2Data,
  basicTab3Boolean,
  basicTab3Data,
  basicTab4Boolean,
  basicTab4Data,
  basicTab5Boolean,
  basicTab5Data,
  basicTab5SelectedCategory,
  jwtInfo,
  schoolInfo,
  SchoolListInfo,
} from '../../state';
import { useGetOwnerAdminSettingsSchoolWaitingCheck } from '../../../hooks/owner-admin-settings/useGetOwnerAdminSettingsSchoolWaitingCheck';
import { useMemberLoginStatMemUpdate } from '../../../hooks/member/useMemberLoginStatMemUpdate';
import dayjs from 'dayjs';

const Header = () => {
  // 하트비트 시작 (10분마다)
  useHeartbeat(600000);

  const jwt = useAtomValue(jwtInfo);
  const [basicTab1State, setBasicTab1State] = useAtom(basicTab1Boolean);
  const [basicTab1, setBasicTab1] = useAtom(basicTab1Data);
  const [basicTab2State, setBasicTab2State] = useAtom(basicTab2Boolean);
  const [basicTab2, setBasicTab2] = useAtom(basicTab2Data);
  const [basicTab3State, setBasicTab3State] = useAtom(basicTab3Boolean);
  const [basicTab3, setBasicTab3] = useAtom(basicTab3Data);
  const [basicTab4State, setBasicTab4State] = useAtom(basicTab4Boolean);
  const [basicTab4, setBasicTab4] = useAtom(basicTab4Data);
  const [basicTab5State, setBasicTab5State] = useAtom(basicTab5Boolean);
  const [basicTab5, setBasicTab5] = useAtom(basicTab5Data);
  const [touchCol, setTouchCol] = useAtom(basicTab5SelectedCategory);
  const [school, setSchool] = useAtom(schoolInfo);

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { resetData } = useResetData();

  const { mutate: postMyTreatmentPage } = usePostMyTreatmentPage();
  const { mutateAsync: postSymptom } = usePostSymptom();

  // 관리자 학교 승인 대기 목록 존재 여부
  const { data: ownerSchoolWaiting, refetch: refetchOwnerSchoolWaiting } =
    useGetOwnerAdminSettingsSchoolWaitingCheck();

  // 학생 등록
  const { mutate: postStudent } = usePostStudent();
  const { filterParams: postFilterParams } = useFilterParams(
    defaultPostStudentApiForm,
  );

  // 학생 정보 수정
  const { mutate: patchStudent } = usePatchStudent();
  const { filterParams: patchFilterParams } = useFilterParams(
    defaultPatchStudentApiForm,
  );

  // 교직원 정보 저장/수정
  const { mutate: patchWorker } = usePatchWorker();
  const { mutate: postWorker } = usePostWorker();
  const { mutateAsync: patchExternalPerson } = usePatchExternalPerson(2);
  const { mutateAsync: postExternalPersonAll } = usePostExternalPersonAll();

  const [isSubMenuVisible, setIsSubMenuVisible] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const { mutate: postMemberLoginStatMemUpdate } =
    useMemberLoginStatMemUpdate();

  // ✅ jwt의 schoolList를 그대로 options로 사용
  const schoolOptions: SchoolListInfo[] = useMemo(
    () => jwt?.schoolList ?? [],
    [jwt],
  );

  useEffect(() => {
    let lastLoginDate = localStorage.getItem('lastLoginDate');
    if (!lastLoginDate || lastLoginDate !== dayjs().format('YYYY-MM-DD')) {
      postMemberLoginStatMemUpdate();
      localStorage.setItem('lastLoginDate', dayjs().format('YYYY-MM-DD'));
    }
  }, [window.location.href]);

  // ✅ 최초 렌더링 시 선택값이 없고 schoolList가 존재한다면 첫 번째 학교를 기본 선택, 만약 localStorage에 학교 id 가 있으면 바로 찾아서 적용
  useEffect(() => {
    if (
      !school &&
      schoolOptions.length > 0 &&
      localStorage.getItem('schoolOid') === null
    ) {
      setSchool(schoolOptions[0]);
      localStorage.setItem('schoolOid', String(schoolOptions[0]?.oid));
      localStorage.setItem(
        'schoolSub',
        String(schoolOptions[0]?.mySchoolSubList?.[0]),
      );
    } else if (
      !school &&
      schoolOptions.length > 0 &&
      localStorage.getItem('schoolOid') !== null
    ) {
      setSchool(
        schoolOptions.find(
          (s) => s.oid === Number(localStorage.getItem('schoolOid')),
        ) || schoolOptions[0],
      );
    }
  }, [school, schoolOptions, setSchool]);

  const { mutate: postMemberSignOut } = useMemberSignOut(resetData);

  const handleLogout = () => {
    handleModal({
      isOpen: true,
      title: '로그아웃',
      contents: '로그아웃 하시겠습니까?',
      callback: () => {
        localStorage.removeItem('autoLogin');
        postMemberSignOut();
      },
      type: 'select',
    });
  };

  const handleCheckActive = (menuPaths: string | string[]) => {
    const currentPath = window.location.pathname;
    const basePath = import.meta.env.VITE_CLIENT_URL.replace(
      window.location.origin,
      '',
    );
    const normalized = currentPath.replace(`${basePath}/`, '');
    const segments = normalized.split('/'); // ['basic-data', 'tab-10', 'detail', '3']

    const match = (path: string) => {
      const menuSegment = path.split('/')[0]; // 예: 'basic-data'
      const subSegment = path.split('/')[1]; // 예: 'tab-1'

      const seg1 = segments[0]; // current 첫 segment
      const seg2 = segments[1]; // current 두 번째 segment

      return seg1 === menuSegment && seg2 === subSegment;
    };

    if (Array.isArray(menuPaths)) {
      return menuPaths.some(match) ? 'active' : '';
    }

    return match(menuPaths) ? 'active' : '';
  };

  // debounce ref 로직 추가
  const hoverTimeoutRef = useRef<number | null>(null);

  const handleMouseEnter = () => {
    // 기존 타이머 제거
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }

    hoverTimeoutRef.current = setTimeout(() => {
      if (jwt?.adminYn === 'Y') {
        refetchOwnerSchoolWaiting();
      }
    }, 300) as unknown as number;

    // 기존 submenu 로직 유지
    timeoutRef.current = setTimeout(() => {
      setIsSubMenuVisible(true);
    }, 150) as unknown as number;
  };

  const handleMouseLeave = () => {
    // 마우스가 떠나면 타이머 취소하고 서브메뉴 숨김
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsSubMenuVisible(false);
  };

  const urlPath = import.meta.env.VITE_URL_PATH;
  // 특정 경로에 대해 확인이 필요한 경로 배열
  const confirmPaths = [
    `${urlPath}/basic-data/tab-1`,
    `${urlPath}/basic-data/tab-2`,
    `${urlPath}/basic-data/tab-3`,
    `${urlPath}/basic-data/tab-4`,
    `${urlPath}/basic-data/tab-5`,
  ];

  const clearState = () => {
    setBasicTab1State(false);
    setBasicTab1(null);

    setBasicTab2State(false);
    setBasicTab2(null);

    setBasicTab3State(false);
    setBasicTab3(null);

    setBasicTab4State(false);
    setBasicTab4(null);

    setBasicTab5State(false);
    setBasicTab5([]);
    setTouchCol([]);
  };

  const handleNavigateWithConfirm = (
    path: string,
    str: string = `작성된 내용이 저장되지 않았습니다.\n 저장 후 이동하시겠습니까?\n\n'아니요'를 누르면 저장하지 않고\n이동합니다.`,
  ) => {
    const currentPath = window.location.pathname;
    const urlPath = import.meta.env.VITE_URL_PATH;

    const targetPath = `${urlPath}/${path}`;

    // ✅ 현재 페이지면 이동 막기
    if (currentPath === targetPath) {
      return;
    }

    if (location?.pathname?.includes('home') && path.includes('home')) {
      return;
    }
    // 현재 경로가 confirmPaths 안에 있는지 체크
    if (confirmPaths.includes(currentPath)) {
      if (
        `${urlPath}/${path}` !== currentPath &&
        (basicTab1State ||
          basicTab2State ||
          basicTab3State ||
          (basicTab4State &&
            Array.isArray(basicTab4) &&
            basicTab4.some((item: any) => item?.modify)) ||
          basicTab5State)
      ) {
        // 디버깅: tab4 이동 경고가 계속 뜨는 원인 추적
        // eslint-disable-next-line no-console
        console.log('[Header][NavigateConfirm]', {
          currentPath,
          target: `${urlPath}/${path}`,
          basicTab1State,
          basicTab2State,
          basicTab3State,
          basicTab4State,
          basicTab4IsArray: Array.isArray(basicTab4),
          basicTab4ModifyCount: Array.isArray(basicTab4)
            ? basicTab4.filter((item: any) => item?.modify).length
            : null,
          basicTab5State,
        });
        handleModal({
          isOpen: true,
          title: '확인',
          contents: str,
          type: 'select',
          btnText: '네',
          btnText2: '아니요',
          closeAction: () => {
            clearState();
            goToNavigation(path, {}, false);
          },
          // X 버튼 클릭 시에는 아무것도 하지 않음 (모달만 닫기)
          callback: () => {
            // console.log(
            //   '저장 후 이동 선택됨, 현재 상태:',
            //   basicTab1State,
            //   basicTab2State,
            //   basicTab3State,
            //   basicTab4State,
            //   basicTab5State,
            // );
            if (basicTab1State) {
              Tab1HandleSave(path);
              return;
            }
            if (basicTab2State) {
              Tab2HandleSave(path);
              return;
            }
            if (basicTab3State) {
              Tab3HandleSave(path);
              return;
            }
            if (
              Array.isArray(basicTab4) &&
              basicTab4.some((item: any) => item?.modify)
            ) {
              Tab4HandleSave(path);
              return;
            }
            if (basicTab5State) {
              Tab5HandleSave(path);
              return;
            }
          },
        });
        return;
      }
      clearState();
      goToNavigation(path, {}, false);
    } else {
      clearState();
      goToNavigation(path, {}, false);
    }
  };

  const Tab1HandleSave = (path: string) => {
    const modified = basicTab1.filter((item: any) => item.modify);
    if (!modified?.length) {
      clearState();
      goToNavigation(path, {}, false);
      // handleModal({
      //   isOpen: true,
      //   title: '학생 정보 저장',
      //   contents: '수정된 정보가 없습니다.',
      //   type: 'alert',
      //   depth: 5,
      // });
      return;
    }

    const existingStudents = modified
      .filter((s: any) => !s.newRow)
      .map((s: any) =>
        patchFilterParams({
          ...s,
          className: s.class ?? '', // className 새로 추가 (class 값 복사)
          학생개인번호: s.stdidfyNo,
          stdidfyNo: s.stdidfyNo,
        }),
      );

    const newStudents = modified
      .filter((s: any) => s.newRow)
      .map((s: any) =>
        postFilterParams({
          ...s,
          className: s.class ?? '', // className 새로 추가 (class 값 복사)
          tocareYn: s.tocareYn === 'Y' ? true : false,
          specialYn: s.specialYn === 'Y' ? true : false,
        }),
      );

    if (existingStudents.length > 0) {
      patchStudent(existingStudents, {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            if (newStudents.length > 0) {
              postStudent(
                { list: newStudents, type: 'INSERT' },
                {
                  onSuccess: (res) => {
                    if (
                      String(res?.data?.code) === '0000' &&
                      res?.status === 200
                    ) {
                      clearState();
                      goToNavigation(path, {}, false);
                    }
                  },
                },
              );
            }
            clearState();
            goToNavigation(path, {}, false);
          }
        },
      });
      clearState();
      goToNavigation(path, {}, false);
      return;
    }

    if (newStudents.length) {
      postStudent(
        { list: newStudents, type: 'INSERT' },
        {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              clearState();
              goToNavigation(path, {}, false);
            }
          },
        },
      );
    }
  };

  const Tab2HandleSave = (path: string) => {
    const modified = basicTab2?.filter((s: any) => s.modify);
    if (!modified.length) {
      clearState();
      goToNavigation(path, {}, false);
      // handleModal({
      //   isOpen: true,
      //   title: '교직원 정보 저장',
      //   contents: '수정된 정보가 없습니다.',
      //   type: 'alert',
      // });
      return;
    }

    const existingWorkers = modified
      .filter((s: any) => !s.newRow)
      .map((s: any) => ({
        ...s,
        className: s.department ?? '', // className 새로 추가 (class 값 복사)
        department: s.department ?? '',
        class: s.department ?? '',
        healthMemo: s.healthMemo ?? '',
      }));

    const newWorkers = modified
      .filter((s: any) => s.newRow)
      .map((s: any) => ({
        ...s,
        className: s.department ?? '', // className 새로 추가 (class 값 복사)
        department: s.department ?? '',
        class: s.department ?? '',
        tocareYn: s.tocareYn === 'Y' ? true : false,
        idfyNo: s.idfyNo || null,
        healthMemo: s.healthMemo ?? '',
      }));

    if (existingWorkers.length > 0) {
      patchWorker(existingWorkers, {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            if (newWorkers.length > 0) {
              postWorker(
                { list: newWorkers },
                {
                  onSuccess: (res) => {
                    if (
                      String(res?.data?.code) === '0000' &&
                      res?.status === 200
                    ) {
                      clearState();
                      goToNavigation(path, {}, false);
                    }
                  },
                },
              );
            }
            clearState();
            goToNavigation(path, {}, false);
          }
        },
      });
    }

    if (newWorkers.length) {
      postWorker(
        { list: newWorkers },
        {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              clearState();
              goToNavigation(path, {}, false);
            }
          },
        },
      );
    }
  };

  const Tab3HandleSave = async (path: string) => {
    const modified = basicTab3?.filter((item: any) => item.modify) ?? [];
    if (!modified?.length) {
      clearState();
      goToNavigation(path, {}, false);
      // handleModal({
      //   isOpen: true,
      //   title: '학생 정보 저장',
      //   contents: '수정된 정보가 없습니다.',
      //   type: 'alert',
      //   depth: 5,
      // });
      return;
    }

    const schoolSub = localStorage.getItem('schoolSub') || '';
    const newExternalPersons = modified
      .filter((s: any) => s.newRow)
      .map((s: any) => ({
        schoolOid: s.schoolOid,
        schoolSub,
        year: s.year,
        grade: s.type === 'ES' ? (s.grade ?? '') : '',
        className: s.type === 'ES' ? '외부학생' : '',
        name: (s.name ?? '').trim(),
        tocareYn: s.type === 'EP' ? 'N' : s.tocareYn,
        specialYn: s.type === 'EP' ? 'N' : s.specialYn,
        gender: s.gender,
        healthMemo: s.type === 'EP' ? '' : (s.healthMemo ?? ''),
        caution: s.type === 'EP' ? '' : (s.caution ?? ''),
        note: s.type === 'ES' ? '' : (s.note ?? ''),
        type: s.type,
      }));

    const existingExternalPersons = modified
      .filter((s: any) => !s.newRow && s.oid > 0)
      .map((s: any) => ({
        externalPersonOid: s.oid,
        schoolOid: s.schoolOid,
        year: s.year,
        grade: s.type === 'ES' ? (s.grade ?? '') : '',
        className: s.type === 'ES' ? (s.className ?? '외부학생') : '',
        name: s.name,
        gender: s.gender,
        tocareYn: s.type === 'EP' ? 'N' : s.tocareYn,
        specialYn: s.type === 'EP' ? 'N' : s.specialYn,
        healthMemo: s.type === 'EP' ? '' : (s.healthMemo ?? ''),
        caution: s.type === 'EP' ? '' : (s.caution ?? ''),
        note: s.type === 'ES' ? '' : (s.note ?? ''),
        type: s.type,
      }));

    try {
      if (newExternalPersons.length > 0) {
        const postRes = await postExternalPersonAll(newExternalPersons);
        if (String(postRes?.data?.code) !== '0000' || postRes?.status !== 200) {
          return;
        }
      }

      if (existingExternalPersons.length > 0) {
        const patchRes = await patchExternalPerson(existingExternalPersons);
        if (
          String(patchRes?.data?.code) !== '0000' ||
          patchRes?.status !== 200
        ) {
          return;
        }
      }

      clearState();
      goToNavigation(path, {}, false);
    } catch {
      // 각 훅 onError에서 안내 모달 처리
    }
  };

  const Tab4HandleSave = (path: string) => {
    // console.log('Tab4HandleSave 호출됨, path:', path);
    // console.log('basicTab4 데이터:', basicTab4);

    const modified = basicTab4?.filter((item: any) => item.modify);
    // console.log('수정된 항목들:', modified);

    if (!modified || modified.length === 0) {
      // console.log('수정된 내용이 없음');
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '수정된 내용이 없습니다.',
        type: 'alert',
      });
      return;
    }

    if (
      modified?.some(
        (item: any) =>
          item.symptomList.length === 0 || item.treatmentList.length === 0,
      )
    ) {
      // console.log('증상 또는 처방이 누락됨');
      handleModal({
        isOpen: true,
        title: '저장 실패',
        contents:
          '증상 또는 처방이 누락되어 저장할 수 없습니다.\n수정된 내용 중 누락된 항목을 확인해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }

    // console.log('API 호출 시작');
    postMyTreatmentPage(
      {
        schoolOid: localStorage.getItem('schoolOid') ?? null,
        list: modified,
      },
      {
        onSuccess: (res) => {
          // console.log('API 응답:', res);
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            // console.log('저장 성공, 페이지 이동');
            setBasicTab4State(false);
            setBasicTab4(null);
            goToNavigation(path, {}, false);
          }
        },
        onError: (error) => {
          // console.log('API 에러:', error);
        },
      },
    );
  };

  const Tab5HandleSave = async (path: string) => {
    try {
      await Promise.all(
        touchCol.map((colIndex) => {
          const category = basicTab4[colIndex];
          return postSymptom({
            schoolOid: school?.oid ?? null,
            symptomCategoryCode: category.symptomCategoryCode,
            list: category.list?.map(
              (e: GetSymptomAllFormList, idx: number) => ({
                ...e,
                orderNum: idx + 1,
              }),
            ),
          });
        }),
      );
      setBasicTab5State(false);
      setBasicTab5([]);
      setTouchCol([]);
      goToNavigation(path, {}, false);
    } catch (err) {
      console.error('저장 중 오류 발생:', err);
    } finally {
    }
  };

  const isShowMenu = jwt?.schoolList && jwt?.schoolList?.length > 0;

  return (
    <header className='header_wrap'>
      {isShowMenu ? (
        <nav>
          <h1>
            <a
              onClick={() => {
                if (isShowMenu) {
                  handleNavigateWithConfirm('home');
                }
              }}
            >
              <img
                alt='logo'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/header_logo.svg`}
                className='intro_logo_img'
              />
            </a>
          </h1>
          <div
            className='menu_wrap'
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <ul
              className={`header_menu_list ${
                jwt?.role?.toUpperCase() === 'OWNER' ? 'admin-mode' : ''
              }`}
            >
              <li
                className={`main-menu ${handleCheckActive([
                  'menu/journal-usage-status',
                  'menu/setting',
                  'menu/my-info',
                ])}`}
              >
                <a>메뉴</a>
                <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                  <li
                    className={handleCheckActive('menu/my-info') && 'active'}
                    onClick={() => handleNavigateWithConfirm('menu/my-info')}
                  >
                    <a>내 정보 확인</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('menu/journal-usage-status') && 'active'
                    }
                    onClick={() =>
                      goToNavigation('menu/journal-usage-status', {}, false)
                    }
                  >
                    <a>일지 사용자 현황</a>
                  </li>
                  <li
                    className={handleCheckActive('menu/setting') && 'active'}
                    onClick={() => handleNavigateWithConfirm('menu/setting')}
                  >
                    <a>환경 설정</a>
                  </li>
                </ul>
              </li>
              <li
                className={`main-menu ${handleCheckActive([
                  'basic-data/tab-1',
                  'basic-data/tab-2',
                  'basic-data/tab-3',
                  'basic-data/tab-4',
                  'basic-data/tab-5',
                ])}`}
              >
                <a>기본자료</a>
                <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                  <li
                    className={
                      handleCheckActive('basic-data/tab-1') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('basic-data/tab-1')
                    }
                  >
                    <a>학생/요보호자 등록</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('basic-data/tab-2') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('basic-data/tab-2')
                    }
                  >
                    <a>교직원 등록 및 현황</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('basic-data/tab-3') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('basic-data/tab-3')
                    }
                  >
                    <a>기타 인원 등록 및 현황</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('basic-data/tab-4') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('basic-data/tab-4')
                    }
                  >
                    <a>맞춤처방관리</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('basic-data/tab-5') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('basic-data/tab-5')
                    }
                  >
                    <a>병명등록</a>
                  </li>
                </ul>
              </li>
              <li
                className={`main-menu ${handleCheckActive([
                  'medicine-management/tab-1',
                  'medicine-management/tab-2',
                ])}`}
              >
                <a>약품관리</a>
                <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                  <li
                    className={
                      handleCheckActive('medicine-management/tab-1') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('medicine-management/tab-1')
                    }
                  >
                    <a>약품등록</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('medicine-management/tab-2') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('medicine-management/tab-2')
                    }
                  >
                    <a>약품 현황 및 재고</a>
                  </li>
                </ul>
              </li>
              <li
                className={`main-menu ${handleCheckActive([
                  'tocare-special-management/tab-1',
                ])}`}
              >
                <a>요보호/특수 관리</a>
                <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                  <li
                    className={
                      handleCheckActive('tocare-special-management/tab-1') &&
                      'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm(
                        'tocare-special-management/tab-1',
                      )
                    }
                  >
                    <a>보건실 이용현황</a>
                  </li>
                </ul>
              </li>
              <li
                className={`main-menu ${handleCheckActive([
                  'usage-status/tab-1',
                  'usage-status/tab-2',
                  'usage-status/tab-3',
                  'usage-status/tab-4',
                  'usage-status/tab-5',
                ])}`}
              >
                <a>이용현황</a>
                <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                  <li
                    className={
                      handleCheckActive('usage-status/tab-1') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('usage-status/tab-1')
                    }
                  >
                    <a>다빈도 이용학생 현황</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('usage-status/tab-2') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('usage-status/tab-2')
                    }
                  >
                    <a>보건실 이용현황</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('usage-status/tab-3') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('usage-status/tab-3')
                    }
                  >
                    <a>학생 병원이송 현황</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('usage-status/tab-4') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('usage-status/tab-4')
                    }
                  >
                    <a>학생 건강상담 현황</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('usage-status/tab-5') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('usage-status/tab-5')
                    }
                  >
                    <a>교직원 보건실 이용현황</a>
                  </li>
                </ul>
              </li>
              <li
                className={`main-menu ${handleCheckActive([
                  'search-total/tab-1',
                  'search-total/tab-2',
                  'search-total/tab-3',
                  'search-total/tab-4',
                  'search-total/tab-5',
                  'search-total/tab-6',
                  'search-total/tab-7',
                ])}`}
              >
                <a>검색/집계</a>
                <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                  <li
                    className={
                      handleCheckActive('search-total/tab-1') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('search-total/tab-1')
                    }
                  >
                    <a>전체 계통 집계</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('search-total/tab-2') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('search-total/tab-2')
                    }
                  >
                    <a>학년, 반, 월 집계</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('search-total/tab-3') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('search-total/tab-3')
                    }
                  >
                    <a>학생 병원이송 집계</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('search-total/tab-4') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('search-total/tab-4')
                    }
                  >
                    <a>학생 건강상담 집계</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('search-total/tab-5') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('search-total/tab-5')
                    }
                  >
                    <a>질환(병명)별 집계</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('search-total/tab-6') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('search-total/tab-6')
                    }
                  >
                    <a>행사검색</a>
                  </li>
                  <li
                    className={
                      handleCheckActive('search-total/tab-7') && 'active'
                    }
                    onClick={() =>
                      handleNavigateWithConfirm('search-total/tab-7')
                    }
                  >
                    <a>대기자 전체 명단</a>
                  </li>
                </ul>
              </li>
              <li
                className={`main-menu ${handleCheckActive([
                  'community/tab-1',
                  'community/tab-1/detail',
                  'community/tab-2',
                  'community/tab-2/detail',
                ])}`}
              >
                <a>커뮤니티</a>
                <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                  <li
                    className={handleCheckActive('community/tab-1') && 'active'}
                    onClick={() => handleNavigateWithConfirm('community/tab-1')}
                  >
                    <a>공지사항</a>
                  </li>
                  <li
                    className={handleCheckActive('community/tab-2') && 'active'}
                    onClick={() => handleNavigateWithConfirm('community/tab-2')}
                  >
                    <a>Q&A</a>
                  </li>
                </ul>
              </li>
              {jwt?.role?.toUpperCase() === 'OWNER' && (
                <li
                  className={`main-menu ${handleCheckActive([
                    'admin-page/tab-1',
                    'admin-page/tab-2',
                    'admin-page/tab-3',
                    'admin-page/tab-4',
                    'admin-page/tab-5',
                    'admin-page/tab-6',
                    'admin-page/tab-7',
                    'admin-page/tab-8',
                    'admin-page/tab-9',
                    'admin-page/tab-10',
                    'admin-page/tab-11',
                  ])}`}
                >
                  <a>관리자페이지</a>
                  <ul
                    className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}
                  >
                    <li
                      className={
                        handleCheckActive('admin-page/tab-1') && 'active'
                      }
                      onClick={() =>
                        handleNavigateWithConfirm('admin-page/tab-1')
                      }
                    >
                      <a>지역별 보건실 이용현황</a>
                    </li>
                    <li
                      className={
                        handleCheckActive('admin-page/tab-2') && 'active'
                      }
                      onClick={() =>
                        handleNavigateWithConfirm('admin-page/tab-2')
                      }
                    >
                      <a>전국 약품별 이용현황</a>
                    </li>
                    <li
                      className={
                        handleCheckActive('admin-page/tab-3') && 'active'
                      }
                      onClick={() =>
                        handleNavigateWithConfirm('admin-page/tab-3')
                      }
                    >
                      <a>다빈도 약품 사용현황</a>
                    </li>
                    <li
                      className={
                        handleCheckActive('admin-page/tab-4') && 'active'
                      }
                      onClick={() =>
                        handleNavigateWithConfirm('admin-page/tab-4')
                      }
                    >
                      <a>접속자 집계(ID별)</a>
                    </li>
                    <li
                      className={
                        handleCheckActive('admin-page/tab-5') && 'active'
                      }
                      onClick={() =>
                        handleNavigateWithConfirm('admin-page/tab-5')
                      }
                    >
                      <a>기간별 병명 누적집계</a>
                    </li>
                    <li
                      className={
                        handleCheckActive('admin-page/tab-6') && 'active'
                      }
                      onClick={() =>
                        handleNavigateWithConfirm('admin-page/tab-6')
                      }
                    >
                      <a>기간별 처치 누적집계</a>
                    </li>
                    <li
                      className={
                        handleCheckActive('admin-page/tab-7') && 'active'
                      }
                      onClick={() =>
                        handleNavigateWithConfirm('admin-page/tab-7')
                      }
                    >
                      <a>회원정보 관리</a>
                    </li>
                    <li
                      className={
                        handleCheckActive('admin-page/tab-8') && 'active'
                      }
                      onClick={() =>
                        handleNavigateWithConfirm('admin-page/tab-8')
                      }
                    >
                      <a>배너 관리</a>
                    </li>
                    <li
                      className={
                        handleCheckActive('admin-page/tab-9') && 'active'
                      }
                      onClick={() =>
                        handleNavigateWithConfirm('admin-page/tab-9')
                      }
                    >
                      <a>말풍선 관리</a>
                    </li>
                    <li
                      className={
                        handleCheckActive('admin-page/tab-10') && 'active'
                      }
                      onClick={() =>
                        handleNavigateWithConfirm('admin-page/tab-10')
                      }
                    >
                      <a>의약품 등록 요청 관리</a>
                    </li>
                    <li
                      className={
                        handleCheckActive('admin-page/tab-11') && 'active'
                      }
                      onClick={() =>
                        handleNavigateWithConfirm('admin-page/tab-11')
                      }
                    >
                      <a>학교 관리</a>
                    </li>
                    <li
                      className={
                        handleCheckActive('admin-page/tab-12') && 'active'
                      }
                      onClick={() =>
                        handleNavigateWithConfirm('admin-page/tab-12')
                      }
                    >
                      <a>
                        <span
                          style={
                            ownerSchoolWaiting
                              ? {
                                  backgroundColor: '#fff3cd',
                                  color: '#000',
                                  padding: '4px 8px',
                                  borderRadius: '4px',
                                  fontWeight: '600',
                                  display: 'inline-block',
                                }
                              : {}
                          }
                        >
                          승인 대기 학교 관리
                          {ownerSchoolWaiting && (
                            <p style={{ fontSize: '0.9rem' }}>(신규 등록)</p>
                          )}
                        </span>
                      </a>
                    </li>
                  </ul>
                </li>
              )}
            </ul>
            <div
              className={`submenu_background ${isSubMenuVisible ? 'visible' : ''} ${
                jwt?.role?.toUpperCase() === 'OWNER' ? 'admin-mode' : ''
              }`}
            ></div>
          </div>

          {/* <div className="sub_menu_wrap"> </div> */}
          {/* ✅ 학교 선택 Select */}
          <Select
            classNamePrefix='header_select'
            isClearable={false}
            isSearchable={false}
            options={schoolOptions}
            getOptionLabel={(option) => option.schoolName}
            getOptionValue={(option) => String(option.oid)}
            value={schoolOptions.find((s) => s.oid === school?.oid) || null}
            onChange={(option) => {
              setSchool(option as SchoolListInfo);
              localStorage.setItem('schoolOid', String(option?.oid));
              localStorage.removeItem('schoolSub');
            }}
            noOptionsMessage={() => ''}
            components={{
              DropdownIndicator: () => (
                <svg
                  width='18'
                  height='18'
                  viewBox='0 0 18 18'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                  style={{ width: '18px', marginRight: '13px' }}
                >
                  <path
                    d='M14.5 6.53711L9 12.0371L3.5 6.53711'
                    stroke='#ffff'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              ),
              IndicatorSeparator: () => null,
            }}
            placeholder='학교 선택'
          />
          <div className={`right-header-wrap ${isShowMenu ? '' : 'ml-400px'}`}>
            <div className='user_name'>{jwt?.name}님</div>
            <button className='logout' type='button' onClick={handleLogout}>
              로그아웃
            </button>
          </div>
        </nav>
      ) : (
        <nav>
          <div className='flex_row_between'>
            <h1>
              <a
                onClick={() => {
                  if (isShowMenu) {
                    handleNavigateWithConfirm('home');
                  }
                }}
              >
                <img
                  alt='logo'
                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/header_logo.svg`}
                  className='intro_logo_img'
                />
              </a>
            </h1>
            <div className={`right-header-wrap`}>
              <div className='user_name'>{jwt?.name}님</div>
              <button className='logout' type='button' onClick={handleLogout}>
                로그아웃
              </button>
            </div>
          </div>
        </nav>
      )}
      {/* <div className="submenu_background"></div> */}
    </header>
  );
};

export default Header;
