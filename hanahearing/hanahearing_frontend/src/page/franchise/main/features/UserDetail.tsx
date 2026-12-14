import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { usePutFranchiseUsersUserIdStatus } from '../hooks/usePutFranchiseUsersUserIdStatus';
import { usePutFranchiseUsersUserId } from '../hooks/usePutFranchiseUsersUserId';
import { useModal } from '../../../../common/hooks/useModal';
import { FranchiseListForm } from '../../interface/main';
import { useQueryClient } from '@tanstack/react-query';
import ManufacturerSelector from '../../../../common/component/manufacturer/ManufacturerSelector';
import { usePostFranchiseUserMain } from '../hooks/usePostFranchiseUserMain';

interface Franchise {
  userFranchiseId: number;
  userId: number;
  franchiseId: number;
  centerName: string;
}

interface UserData {
  userId: number;
  loginId: string;
  name: string;
  mobilePhone: string;
  email: string;
  role: string;
  isDeleted: boolean;
  mainFlag: boolean;
  registeredAt: string;
  userFranchiseList: Franchise[];
  isBoardExcluded?: boolean;
  manufacturerIds?: number[];
}

const UserDetail = ({
  data,
  franchiseAllList,
  selectFranchise,
  pageNo,
  isDeleted,
}: {
  data: UserData;
  franchiseAllList?: FranchiseListForm[];
  selectFranchise: number | null;
  pageNo: number;
  isDeleted: boolean | null;
}) => {
  const qc = useQueryClient();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [franchiseList, setFranchiseList] = useState<Franchise[]>([]);
  const [selectedFranchiseId, setSelectedFranchiseId] = useState<number | null>(
    null,
  );
  const [isBoardExcluded, setIsBoardExcluded] = useState<boolean>(
    data?.isBoardExcluded ?? false,
  );
  const [manufacturerIds, setManufacturerIds] = useState<(number | null)[]>(
    data?.manufacturerIds ? [...data.manufacturerIds, null] : [null],
  );

  const { handleModal } = useModal();

  const { handleSubmit, reset } = useForm({
    defaultValues: data,
  });
  const { mutate: userIsDeleted } = usePutFranchiseUsersUserIdStatus();
  const { mutate: userUpdate } = usePutFranchiseUsersUserId();

  // data가 변경될 때 폼 리셋
  useEffect(() => {
    reset(data);
  }, [data, reset]);

  // editMode가 true로 전환될 때 리스트 복사
  useEffect(() => {
    if (editMode) {
      setFranchiseList([...data.userFranchiseList]);
      setIsBoardExcluded(data?.isBoardExcluded ?? false);
      setManufacturerIds(
        data?.manufacturerIds ? [...data.manufacturerIds, null] : [null],
      );
    }
  }, [editMode, data]);

  const getRoleName = (role: string | number) => {
    switch (String(role)) {
      case '1':
        return '본부관리자';
      case '2':
        return '가맹관리자';
      case '3':
        return '직원';
      case '4':
        return '제조사용';
      default:
        return '알 수 없음';
    }
  };

  // 저장 버튼
  const onSubmit = (formData: UserData) => {
    const validManufacturerIds = manufacturerIds.filter(
      (m): m is number => m !== null,
    );

    const updatedData = {
      ...data, // 원본 데이터의 모든 필드를 먼저 포함
      ...formData, // formData로 덮어쓰기
      userId: data.userId,
      isDeleted: data.isDeleted,
      userFranchiseList: franchiseList, // 현재 편집된 리스트로 반영
      isBoardExcluded: isBoardExcluded,
      manufacturerIds: data?.role === '4' ? validManufacturerIds : undefined, // role='4'일 때만 포함
    };
    userUpdate(updatedData, {
      onSuccess: (res) => {
        if (res?.data?.code === '0000') {
          qc.invalidateQueries({
            queryKey: [
              'getFranchiseFranchiseIdUsers',
              selectFranchise,
              10,
              pageNo,
              isDeleted,
            ],
          });
          handleModal({
            isOpen: true,
            title: '직원 정보 수정',
            contents: '직원 정보가 수정되었습니다!',
            type: 'confirm',
          });
          return;
        }
        handleModal({
          isOpen: true,
          title: '직원 정보 수정',
          contents: '직원 정보 수정에 실패하었습니다!',
          type: 'error',
        });
      },
      onError: () => {
        handleModal({
          isOpen: true,
          title: '직원 정보 수정',
          contents: '직원 정보 수정에 실패하었습니다!',
          type: 'error',
        });
      },
    });
    setEditMode(false);
  };

  const handleCancel = () => {
    reset(data);
    setFranchiseList([...data.userFranchiseList]);
    setIsBoardExcluded(data?.isBoardExcluded ?? false);
    setManufacturerIds(
      data?.manufacturerIds ? [...data.manufacturerIds, null] : [null],
    );
    setEditMode(false);
  };

  const handleIsDeleted = () => {
    const isDeleted = !data?.isDeleted;
    handleModal({
      isOpen: true,
      title: '알림',
      contents: `정말로 ${isDeleted ? '비활성화' : '활성화'} 하시겠습니까?`,
      type: 'warning',
      callback: () => {
        userIsDeleted({ userId: data?.userId, isDeleted });
      },
    });
  };

  const handleUpdate = () => setEditMode(true);

  // 삭제 버튼
  const handleRemoveFranchise = (indexToRemove: number) => {
    setFranchiseList((prevList) =>
      prevList.filter((_, index) => index !== indexToRemove),
    );
  };

  // 추가 버튼 로직
  const handleAddFranchise = () => {
    if (!selectedFranchiseId) return;

    const selectedFranchise = franchiseAllList?.find(
      (item) => Number(item.franchiseId) === selectedFranchiseId,
    );
    if (!selectedFranchise) return;

    // 중복 체크
    const alreadyExists = franchiseList.some(
      (f) => f.franchiseId === selectedFranchiseId,
    );
    if (alreadyExists) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '이미 선택 된 센터입니다.',
        type: 'error',
      });
      return;
    }

    const newFranchise: Franchise = {
      userFranchiseId: 0, // 새로 추가된 항목이므로 임시 ID
      userId: data.userId,
      franchiseId: Number(selectedFranchise.franchiseId),
      centerName: selectedFranchise.centerName,
    };

    setFranchiseList((prev) => [...prev, newFranchise]);
    setSelectedFranchiseId(null); // 선택 초기화
  };

  const { mutate } = usePostFranchiseUserMain();
  const handleMain = () => {
    handleModal({
      isOpen: true,
      title: '알림',
      contents: `대표자로 설정하시겠습니까?`,
      type: 'warning',
      callback: () => {
        mutate({ userId: data.userId, franchiseId: selectFranchise ?? 0 });
      },
    });
  };

  return (
    <div className="card mycard mt-20px">
      <div className="card-body">
        <h3 className="card_heading mb-20px">직원 상세 정보</h3>
        <div className="table_scroll mb-20px">
          <table className="table table-bordered my_table table_detail">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col style={{ width: '33.7%' }} />
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>아이디</th>
                <td>{data?.loginId}</td>
                <th>이름</th>
                <td>{data?.name}</td>
              </tr>
              <tr>
                <th>센터</th>
                {editMode ? (
                  <>
                    <td colSpan={3}>
                      <div className="flex-center-between">
                        <ul className="tbl_list_tokens">
                          {franchiseList.map((item, index) => (
                            <li key={index}>
                              {item.centerName}
                              <button
                                type="button"
                                className="btn btn-default p-0"
                                onClick={() => handleRemoveFranchise(index)}
                              >
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/icon_btn_del_file.svg'
                                  }
                                  alt="삭제"
                                />
                              </button>
                            </li>
                          ))}
                        </ul>
                        <div className="custom-flex">
                          <select
                            className="form-select"
                            value={selectedFranchiseId ?? ''}
                            onChange={(e) =>
                              setSelectedFranchiseId(
                                Number(e.target.value) || null,
                              )
                            }
                          >
                            <option value="">선택</option>
                            {franchiseAllList?.map((franchise) => (
                              <option
                                key={franchise.franchiseId}
                                value={franchise.franchiseId}
                              >
                                {franchise.centerName}
                              </option>
                            ))}
                          </select>
                          <button
                            className="btn btn-light color-3 w-54px px-0 w-xs ml-5px"
                            onClick={handleAddFranchise}
                          >
                            추가
                          </button>
                        </div>
                      </div>
                    </td>
                  </>
                ) : (
                  <>
                    <td>
                      {data?.userFranchiseList
                        ?.map((item) => item.centerName)
                        .filter(Boolean)
                        .join(', ')}
                    </td>
                  </>
                )}
              </tr>
              <tr>
                <th>휴대전화</th>
                <td>{data?.mobilePhone}</td>
                <th>직급</th>
                <td>{getRoleName(data?.role)}</td>
              </tr>
              <tr>
                <th>게시판 추적 제외</th>
                {editMode ? (
                  <td colSpan={3}>
                    <select
                      className="form-select w-135px"
                      value={isBoardExcluded ? 'true' : 'false'}
                      onChange={(e) =>
                        setIsBoardExcluded(e.target.value === 'true')
                      }
                    >
                      <option value="false">추적</option>
                      <option value="true">제외</option>
                    </select>
                  </td>
                ) : (
                  <td colSpan={3}>{data?.isBoardExcluded ? '제외' : '추적'}</td>
                )}
              </tr>
              {data?.role === '4' && (
                <tr>
                  <th>
                    제조사<span className="required">*</span>
                  </th>
                  {editMode ? (
                    <ManufacturerSelector
                      value={manufacturerIds}
                      onChange={setManufacturerIds}
                      required
                    />
                  ) : (
                    <ManufacturerSelector
                      value={data?.manufacturerIds ?? []}
                      onChange={() => {}}
                      readOnly
                    />
                  )}
                </tr>
              )}
              <tr>
                <th>이메일</th>
                <td>{data?.email}</td>
                <th>등록일</th>
                <td>{data?.registeredAt}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {editMode ? (
          <div className="flex-center-end">
            <button
              className="btn btn-primary color-3 w-90px btn_md"
              onClick={handleSubmit(onSubmit)}
            >
              저장
            </button>
            <button
              className="btn btn-light color-4 w-90px btn_md ms-5px"
              onClick={handleCancel}
            >
              취소
            </button>
          </div>
        ) : (
          <div className="flex-center-between">
            <button
              className="btn btn-primary color-3 w-90px btn_md"
              onClick={handleMain}
              disabled={data?.mainFlag}
            >
              대표자 설정
            </button>
            <div className="d-flex">
              <button
                className="btn btn-dark w-90px ms-5px btn_md"
                onClick={handleIsDeleted}
              >
                {data?.isDeleted ? '활성화' : '비활성화'}
              </button>
              <button
                className="btn btn-light color-2 w-90px ms-5px btn_md "
                onClick={handleUpdate}
              >
                수정
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDetail;
