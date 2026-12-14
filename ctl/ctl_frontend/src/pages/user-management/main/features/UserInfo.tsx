import { useEffect, useMemo, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import DateSinglePicker from '../../../../common/components/datepicker/DateSinglePicker';
import CustomSelectUc from '../../../../common/components/selectbox/CustomSelectUc';
import TableColumnFilterRow from '../../../../common/components/table/TableColumnFilterRow';
import { useModal } from '../../../../common/hooks/useModal';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import { filterRowsByColumnFilters } from '../../../../common/utils/filterRowsByColumnFilters';
import {
  formatDisplayDate,
  formatDisplayDateTime,
  formatPhoneNumber,
} from '../../../../common/utils/format';
import { formatMemberPhoneForApi } from '../../../../common/utils/checkValidation';
import PhoneNumberInput from '../../../../common/components/basic/PhoneNumberInput';
import {
  getMemberDepartmentsOption,
  getMemberPositionsOption,
} from '../../../../common/utils/selectOptionUtils';
import { useGetMemberDepartments } from '../../../../hooks/사용자관리/useGetMemberDepartments';
import { useGetMemberDetail } from '../../../../hooks/사용자관리/useGetMemberDetail';
import { useGetMemberPositions } from '../../../../hooks/사용자관리/useGetMemberPositions';
import { usePutMember } from '../../../../hooks/사용자관리/usePutMember';
import {
  defaultPutMemberApiForm,
  GetMemberFormContents,
  PutMemberApiForm,
} from '../../../../interfaces/사용자관리';
import {
  buildPutMemberFormFromDetail,
  getMemberStatusLabel,
  MEMBER_STATUS_FORM_OPTIONS,
} from '../hooks/buildUserInfoForm';
import {
  applyPermissionToggle,
  encodePermissionMode,
  mapDetailPermissionsToRows,
  mapRowsToPutMenuPermissions,
  MenuPermissionRow,
  PermissionField,
} from '../hooks/userInfoPermissionUtils';
import { usePatchMemberPassword } from '../../../../hooks/사용자관리/usePatchMemberPassword';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import { jwtInfo } from '../../../../common/state';

const SELF_MENU_PERMISSION_ALERT = '본인의 메뉴 권한은 수정할 수 없습니다.';

type PermissionSortColumn = 'menu' | 'view' | 'edit' | 'delete';
type SortDirection = 'up' | 'down' | '';

type PermissionSortState = {
  column: PermissionSortColumn;
  direction: SortDirection;
};

/** 권한 테이블 — 메뉴명만 필터, 체크박스 컬럼 제외 */
const PERMISSION_FILTER_COLUMNS = [
  { key: 'menu' },
  { key: 'view', filterable: false },
  { key: 'edit', filterable: false },
  { key: 'delete', filterable: false },
];
const PERMISSION_FILTER_KEYS = PERMISSION_FILTER_COLUMNS.map(
  (column) => column.key,
);

const sortPermissionRows = (
  rows: MenuPermissionRow[],
  column: PermissionSortColumn,
  direction: SortDirection,
): MenuPermissionRow[] => {
  if (!direction) return rows;

  return [...rows].sort((a, b) => {
    if (column === 'menu') {
      const cmp = a.menuName.localeCompare(b.menuName, 'ko');
      return direction === 'up' ? cmp : -cmp;
    }

    const modeCmp = encodePermissionMode(b) - encodePermissionMode(a);
    if (modeCmp !== 0) {
      return direction === 'down' ? modeCmp : -modeCmp;
    }

    return a.menuName.localeCompare(b.menuName, 'ko');
  });
};

const getNextSortState = (
  prev: PermissionSortState,
  column: PermissionSortColumn,
): PermissionSortState => {
  if (prev.column !== column) {
    return { column, direction: 'up' };
  }

  const direction: SortDirection =
    prev.direction === '' ? 'up' : prev.direction === 'up' ? 'down' : '';

  return { column, direction };
};

type MenuPermissionTableProps = {
  rows: MenuPermissionRow[];
  sortState: PermissionSortState;
  editable: boolean;
  onSortColumn: (column: PermissionSortColumn) => void;
  onPermissionChange: (
    menuId: number,
    field: PermissionField,
    checked: boolean,
  ) => void;
};

/** 권한 체크 셀 — td·checkbox 클릭 모두 onToggle(본인 수정 차단 포함) */
const PermissionCheckboxCell = ({
  editable,
  checked,
  onToggle,
}: {
  editable: boolean;
  checked: boolean;
  onToggle: () => void;
}) => {
  const handleClick = () => {
    if (editable) {
      onToggle();
    }
  };

  return (
    <td className={editable ? 'pointer' : ''} onClick={handleClick}>
      <label
        className={`flex_center_center w-100 h-100 ${editable ? 'pointer' : ''}`}
      >
        <input
          type='checkbox'
          className='my_checkbox'
          checked={checked}
          disabled={!editable}
          readOnly
          tabIndex={-1}
          onChange={() => {}}
          onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}
        />
      </label>
    </td>
  );
};

const MenuPermissionTable = ({
  rows,
  sortState,
  editable,
  onSortColumn,
  onPermissionChange,
}: MenuPermissionTableProps) => {
  // 로컬 권한 목록 — 서버 API 없음, appliedFilters로 클라이언트 필터
  const {
    draftFilters,
    setDraftFilter,
    applyColumnFilter,
    appliedFilters,
  } = useTableColumnFilters(PERMISSION_FILTER_KEYS);

  // 메뉴명 컬럼 필터만 유효 (체크박스 컬럼은 filterable: false)
  const visibleRows = useMemo(
    () =>
      filterRowsByColumnFilters(rows, appliedFilters, (row, columnKey) =>
        columnKey === 'menu' ? row.menuName : undefined,
      ),
    [rows, appliedFilters],
  );

  const renderSortClass = (column: PermissionSortColumn) => {
    if (sortState.column !== column || !sortState.direction) {
      return 'sort';
    }

    return `sort ${sortState.direction}`;
  };

  return (
    <div className='table_wrap table_border mb-20px'>
      <table className='my_table '>
        <colgroup>
          <col style={{ width: '44%' }} />
        </colgroup>
        <thead>
          <tr>
            <th onClick={() => onSortColumn('menu')}>
              메뉴/권한 항목
              <div className={renderSortClass('menu')} />
            </th>
            <th onClick={() => onSortColumn('view')}>
              조회
              <div className={renderSortClass('view')} />
            </th>
            <th onClick={() => onSortColumn('edit')}>
              추가/수정
              <div className={renderSortClass('edit')} />
            </th>
            <th onClick={() => onSortColumn('delete')}>
              삭제
              <div className={renderSortClass('delete')} />
            </th>
          </tr>
          <TableColumnFilterRow
            columns={PERMISSION_FILTER_COLUMNS}
            values={draftFilters}
            onChange={setDraftFilter}
            onSearch={applyColumnFilter}
          />
        </thead>
        <tbody>
          {visibleRows.map((row) => (
            <tr key={row.menuId}>
              <td className='t-left'>{row.menuName}</td>
              <PermissionCheckboxCell
                editable={editable}
                checked={row.canView}
                onToggle={() =>
                  onPermissionChange(row.menuId, 'canView', !row.canView)
                }
              />
              <PermissionCheckboxCell
                editable={editable}
                checked={row.canEdit}
                onToggle={() =>
                  onPermissionChange(row.menuId, 'canEdit', !row.canEdit)
                }
              />
              <PermissionCheckboxCell
                editable={editable}
                checked={row.canDelete}
                onToggle={() =>
                  onPermissionChange(row.menuId, 'canDelete', !row.canDelete)
                }
              />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const UserInfo = ({ selectUser }: { selectUser: GetMemberFormContents }) => {
  const jwt = useAtomValue(jwtInfo);
  const { canEdit } = useMenuPermission(7);
  const { handleModal } = useModal();

  const [mode, setMode] = useState<'default' | 'modify'>('default');
  const isModifyMode = mode === 'modify';

  const [permissionRows, setPermissionRows] = useState<MenuPermissionRow[]>([]);
  const [sortState, setSortState] = useState<PermissionSortState>({
    column: 'menu',
    direction: '',
  });

  /** 수정 폼 1회 초기화 세션 — options 참조 변경마다 reset 되는 것 방지 */
  const modifyFormSessionRef = useRef<string | null>(null);

  const detailParams = {
    id: String(selectUser.id ?? ''),
    identifyKey: selectUser.identifyKey ?? '',
  };

  const { data: getMemberDetail } = useGetMemberDetail(detailParams);

  // 로그인 사용자와 상세 조회 대상이 동일하면 메뉴 권한 체크박스 수정 불가
  const isEditingSelf = useMemo(() => {
    const myId = jwt?.id;
    const targetId = getMemberDetail?.id ?? selectUser.id;
    if (myId == null || targetId == null) return false;
    return Number(myId) === Number(targetId);
  }, [jwt?.id, getMemberDetail?.id, selectUser.id]);

  const { data: getMemberPositions } = useGetMemberPositions(
    undefined,
    isModifyMode,
  );
  const { data: getMemberDepartments } = useGetMemberDepartments(
    undefined,
    isModifyMode,
  );

  const { mutate: putMember, isPending: isPutMemberPending } = usePutMember();
  const { mutate: patchMemberPassword } = usePatchMemberPassword();

  const memberPosition = useMemo(
    () => getMemberPositionsOption(getMemberPositions),
    [getMemberPositions],
  );
  const memberDepartment = useMemo(
    () => getMemberDepartmentsOption(getMemberDepartments),
    [getMemberDepartments],
  );

  const { control, register, handleSubmit, reset } = useForm<PutMemberApiForm>({
    defaultValues: defaultPutMemberApiForm,
  });

  // 목록에서 다른 사용자 선택 시 → default 모드로 복귀
  useEffect(() => {
    modifyFormSessionRef.current = null;
    setMode('default');
    setPermissionRows([]);
    setSortState({ column: 'menu', direction: '' });
    reset(defaultPutMemberApiForm);
  }, [selectUser.id, selectUser.identifyKey, reset]);

  // modify 진입 + 상세·직책·부서 옵션 준비 후 useForm 1회 세팅
  useEffect(() => {
    if (!isModifyMode || !getMemberDetail) return;
    if (!getMemberPositions || !getMemberDepartments) return;

    const sessionKey = `${selectUser.id}-${selectUser.identifyKey}`;
    if (modifyFormSessionRef.current === sessionKey) return;

    modifyFormSessionRef.current = sessionKey;
    reset(
      buildPutMemberFormFromDetail(
        getMemberDetail,
        memberPosition,
        memberDepartment,
      ),
    );
    setPermissionRows(
      mapDetailPermissionsToRows(getMemberDetail.menuPermissions),
    );
  }, [
    isModifyMode,
    getMemberDetail,
    getMemberPositions,
    getMemberDepartments,
    memberPosition,
    memberDepartment,
    reset,
    selectUser.id,
    selectUser.identifyKey,
  ]);

  const displayPermissionRows = useMemo(
    () => mapDetailPermissionsToRows(getMemberDetail?.menuPermissions),
    [getMemberDetail?.menuPermissions],
  );

  const sortedDisplayPermissionRows = useMemo(
    () =>
      sortPermissionRows(
        displayPermissionRows,
        sortState.column,
        sortState.direction,
      ),
    [displayPermissionRows, sortState],
  );

  const sortedPermissionRows = useMemo(
    () =>
      sortPermissionRows(permissionRows, sortState.column, sortState.direction),
    [permissionRows, sortState],
  );

  const handleSortColumn = (column: PermissionSortColumn) => {
    setSortState((prev) => getNextSortState(prev, column));
  };

  const handlePermissionChange = (
    menuId: number,
    field: PermissionField,
    checked: boolean,
  ) => {
    if (isEditingSelf) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: SELF_MENU_PERMISSION_ALERT,
        depth: 1,
      });
      return;
    }

    setPermissionRows((prev) =>
      prev.map((row) =>
        row.menuId === menuId
          ? applyPermissionToggle(row, field, checked)
          : row,
      ),
    );
  };

  const handleEnterModify = () => {
    modifyFormSessionRef.current = null;
    setSortState({ column: 'menu', direction: '' });
    setMode('modify');
  };

  const handleCancelModify = () => {
    modifyFormSessionRef.current = null;
    setMode('default');
    setPermissionRows([]);
    reset(defaultPutMemberApiForm);
  };

  const handleResetPassword = () => {
    handleModal({
      isOpen: true,
      contents: '비밀번호를 초기화 하시겠습니까?',
      depth: 1,
      type: 'select',
      callback: () => {
        patchMemberPassword({
          id: String(selectUser.id ?? ''),
          identifyKey: selectUser.identifyKey ?? '',
        });
      },
    });
  };

  /** PUT /api/member */
  const handleSave = handleSubmit((formData) => {
    putMember(
      {
        ...formData,
        phone: formatMemberPhoneForApi(formData.phone ?? ''),
        menuPermissions: isEditingSelf
          ? mapRowsToPutMenuPermissions(
              mapDetailPermissionsToRows(getMemberDetail?.menuPermissions),
            )
          : mapRowsToPutMenuPermissions(permissionRows),
      },
      {
        onSuccess: () => {
          modifyFormSessionRef.current = null;
          setMode('default');
          setPermissionRows([]);
        },
      },
    );
  });

  const statusLabel = getMemberStatusLabel(getMemberDetail?.status);

  return (
    <>
      <section className='contents_sec'>
        <div className='contents_header ptb-17px'>
          <div className='flex_row_center g-14px'>
            <img
              alt='사용자 icon'
              src={`${import.meta.env.VITE_BASE_URL}/assets/icons/ico_user.svg`}
              width={39}
              height={39}
            />
            <div className='flex_col g-6px'>
              <div className='flex_row_center g-10px'>
                <b className='f-700'>{getMemberDetail?.name ?? '-'}</b>
                <span className='status lightgrey'>
                  {getMemberDetail?.position ?? '-'}
                </span>
                {statusLabel && (
                  <span className='status dot green'>{statusLabel}</span>
                )}
              </div>
              <span className='f-12px lh-140 t-grey'>
                @{getMemberDetail?.loginId ?? '-'} ·{' '}
                {getMemberDetail?.department ?? '-'} ·{' '}
                {getMemberDetail?.email ?? '-'}
              </span>
            </div>
          </div>
          {canEdit && (
            <TotalBtn
              btnText='비밀번호 초기화'
              className='line key plr-12px'
              onClick={handleResetPassword}
            />
          )}
        </div>

        {mode === 'default' && (
          <div className='contents_sec_main'>
            <b className='f-14px mb-20px'>기본 정보</b>
            <div className='table_wrap table_border mb-20px'>
              <table className='my_table col_table'>
                <colgroup>
                  <col style={{ width: '140px' }} />
                  <col style={{ width: '31.3%' }} />
                  <col style={{ width: '140px' }} />
                  <col style={{ width: '31.3%' }} />
                </colgroup>
                <tbody>
                  <tr>
                    <th>이름</th>
                    <td>{getMemberDetail?.name ?? '-'}</td>
                    <th>아이디</th>
                    <td>{getMemberDetail?.loginId ?? '-'}</td>
                  </tr>
                  <tr>
                    <th>직책</th>
                    <td>{getMemberDetail?.position ?? '-'}</td>
                    <th>부서</th>
                    <td>{getMemberDetail?.department ?? '-'}</td>
                  </tr>
                  <tr>
                    <th>상태</th>
                    <td>{statusLabel || '-'}</td>
                    <th>이메일</th>
                    <td>{getMemberDetail?.email ?? '-'}</td>
                  </tr>
                  <tr>
                    <th>전화번호</th>
                    <td>
                      {getMemberDetail?.phone
                        ? formatPhoneNumber(getMemberDetail.phone)
                        : '-'}
                    </td>
                    <th>입사일</th>
                    <td>
                      {formatDisplayDate(getMemberDetail?.joinDate)}
                    </td>
                  </tr>
                  <tr>
                    <th>최근 접속</th>
                    <td colSpan={3}>
                      {formatDisplayDateTime(getMemberDetail?.lastLoginTime)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <b className='f-14px mb-20px'>메뉴 권한</b>
            <MenuPermissionTable
              rows={sortedDisplayPermissionRows}
              sortState={sortState}
              editable={false}
              onSortColumn={handleSortColumn}
              onPermissionChange={handlePermissionChange}
            />
            <div className='flex_end'>
              {canEdit && (
                <TotalBtn
                  btnText='수정'
                  className='grey1'
                  onClick={handleEnterModify}
                />
              )}
            </div>
          </div>
        )}

        {mode === 'modify' && (
          <div className='contents_sec_main'>
            <b className='f-14px mb-20px'>기본 정보</b>
            <div className='grid_2_wrap g-20px gtb-12px mb-20px'>
              <label className='flex_col g-10px' htmlFor='name'>
                <p className='grid_label'>
                  이름<span className='required'>*</span>
                </p>
                <input
                  type='text'
                  id='name'
                  className='my_input grid_input'
                  {...register('name', { required: true })}
                />
              </label>
              <label className='flex_col g-10px' htmlFor='loginId'>
                <p className='grid_label'>
                  아이디<span className='required'>*</span>
                </p>
                <input
                  type='text'
                  id='loginId'
                  className='my_input grid_input'
                  {...register('loginId', { required: true })}
                />
              </label>
              <div className='flex_col g-10px'>
                <p className='grid_label'>
                  직책<span className='required'>*</span>
                </p>
                <CustomSelectUc
                  name='positionId'
                  control={control}
                  rules={{ required: true }}
                  options={memberPosition ?? []}
                  className='h-36px br-dc'
                />
              </div>
              <div className='flex_col g-10px'>
                <p className='grid_label'>
                  부서<span className='required'>*</span>
                </p>
                <CustomSelectUc
                  name='departmentId'
                  control={control}
                  rules={{ required: true }}
                  options={memberDepartment ?? []}
                  className='h-36px br-dc'
                />
              </div>
              <div className='flex_col g-10px'>
                <p className='grid_label'>
                  상태<span className='required'>*</span>
                </p>
                <CustomSelectUc
                  name='status'
                  control={control}
                  rules={{ required: true }}
                  options={[...MEMBER_STATUS_FORM_OPTIONS]}
                  className='h-36px br-dc'
                />
              </div>
              <label className='flex_col g-10px' htmlFor='email'>
                <p className='grid_label'>
                  이메일<span className='required'>*</span>
                </p>
                <input
                  type='email'
                  id='email'
                  className='my_input grid_input'
                  {...register('email', { required: true })}
                />
              </label>
              <label className='flex_col g-10px' htmlFor='phone'>
                <p className='grid_label'>전화번호</p>
                <PhoneNumberInput
                  control={control}
                  name='phone'
                  id='phone'
                  className='my_input grid_input'
                />
              </label>
              <div className='flex_col g-10px'>
                <p className='grid_label'>입사일</p>
                <Controller
                  name='joinDate'
                  control={control}
                  render={({ field }) => (
                    <DateSinglePicker
                      date={field.value}
                      onChange={field.onChange}
                      inputClassName='single_date'
                    />
                  )}
                />
              </div>
              <label className='flex_col g-10px' htmlFor='lastAccess'>
                <p className='grid_label'>최근 접속</p>
                <input
                  type='text'
                  id='lastAccess'
                  className='my_input grid_input'
                  readOnly
                  disabled
                  value={formatDisplayDateTime(getMemberDetail?.lastLoginTime, '')}
                />
              </label>
            </div>

            <b className='f-14px mb-20px'>메뉴 권한</b>
            {isEditingSelf && (
              <p className='grey_guide mb-20px'>{SELF_MENU_PERMISSION_ALERT}</p>
            )}
            <MenuPermissionTable
              rows={sortedPermissionRows}
              sortState={sortState}
              editable
              onSortColumn={handleSortColumn}
              onPermissionChange={handlePermissionChange}
            />
            <div className='flex_row_center flex_end g-10px'>
              <TotalBtn
                btnText='취소'
                className='lightgrey'
                onClick={handleCancelModify}
              />
              {canEdit && (
                <TotalBtn
                  btnText='저장'
                  className='color1'
                  onClick={handleSave}
                  disabled={isPutMemberPending}
                />
              )}
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default UserInfo;
