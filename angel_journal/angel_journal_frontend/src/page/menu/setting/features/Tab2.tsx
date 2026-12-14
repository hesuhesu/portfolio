import { useState } from 'react';
import { useAtomValue } from 'jotai';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo, schoolInfo } from '../../../../common/state';
import { useGetAdminHealthMethod } from '../../../../hooks/admin-health-method/useGetAdminHealthMethod';
import HealthManagementModal from '../mod/HealthManagementModal';
import HealthManagementModifyModal from '../mod/HealthManagementModifyModal';
import { GetAdminHealthMethodForm } from '../../../../interface/admin-health-method';
import dayjs from 'dayjs';
import { useDeleteAdminHealthMethodOid } from '../../../../hooks/admin-health-method/useDeleteHealthMethodOid';
import EmptyTr from '../../../../common/components/EmptyTr';

const Tab2 = () => {
  const jwt = useAtomValue(jwtInfo);
  const school = useAtomValue(schoolInfo);
  const { handleModal } = useModal();
  const { data: getAdminHealthMethod } = useGetAdminHealthMethod(
    Number(school?.oid),
  );
  const { mutate: deleteAdminHealthMethodOid } =
    useDeleteAdminHealthMethodOid();

  // 선택된 oid 상태
  const [selectedOids, setSelectedOids] = useState<number[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const handleHealthManagementModal = () => {
    handleModal({
      isOpen: true,
      title: '주 증상 건강 관리 법',
      width: '740px',
      contents: <HealthManagementModal />,
      type: '',
    });
  };

  const handleModify = (item: GetAdminHealthMethodForm) => {
    handleModal({
      isOpen: true,
      title: '주 증상 건강 관리 법',
      width: '740px',
      contents: <HealthManagementModifyModal item={item} />,
      type: '',
    });
  };

  // 개별 체크박스 클릭
  const handleCheck = (oid: number) => {
    setSelectedOids((prev) => {
      const isSelected = prev.includes(oid);
      const newSelected = isSelected
        ? prev.filter((id) => id !== oid)
        : [...prev, oid];
      setSelectAll(newSelected.length === getAdminHealthMethod?.length); // 전체 선택 체크 상태
      return newSelected;
    });
  };

  // 전체 선택 클릭
  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedOids([]);
      setSelectAll(false);
    } else {
      const allOids =
        getAdminHealthMethod?.map(
          (item: GetAdminHealthMethodForm) => item.oid,
        ) || [];
      setSelectedOids(allOids);
      setSelectAll(true);
    }
  };

  // 선택 삭제
  const handleDelete = () => {
    if (selectedOids.length === 0) {
      handleModal({
        isOpen: true,
        contents: '삭제할 건강관리 쪽지를 선택해주세요.',
        type: 'alert',
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: '삭제 하시겠습니까?',
      btnText: '확인',
      btnText2: '취소',
      type: 'select',
      callback: () => {
        selectedOids.forEach((oid) => {
          deleteAdminHealthMethodOid({
            oid: oid,
            schoolOid: Number(school?.oid),
            memberOid: Number(jwt?.['1004IlgUserOid']),
          });
        });
        setSelectedOids([]); // 삭제 후 초기화
        setSelectAll(false);
      },
    });
  };

  return (
    <>
      <h3 className='title mb-25px'>
        건강관리 쪽지 관리
        <div className='result_count'>
          <span className='point'>{getAdminHealthMethod?.length}</span>건
        </div>
      </h3>
      <div className='my_table_wrap setting_table mb-25px'>
        <table className='my_table basic_table'>
          <colgroup>
            <col style={{ width: '70px' }} />
            <col style={{ width: '70px' }} />
            {/* <col style={{ width: '180px' }} /> */}
            <col style={{ width: '180px' }} />
            <col />
            <col style={{ width: '150px' }} />
            <col style={{ width: '100px' }} />
          </colgroup>
          <thead>
            <tr>
              <th className='pointer' onClick={handleSelectAll}>
                <input
                  type='checkbox'
                  className='my_checkbox'
                  checked={selectAll}
                />
              </th>
              <th>No.</th>
              {/* <th>주증상</th> */}
              <th>제목</th>
              <th>내용</th>
              <th>최종수정일시</th>
              <th>수정</th>
            </tr>
          </thead>
          <tbody>
            {getAdminHealthMethod?.length > 0 ? (
              getAdminHealthMethod?.map(
                (item: GetAdminHealthMethodForm, index: number) => (
                  <tr key={item.oid}>
                    <td
                      className='pointer'
                      onClick={() => handleCheck(item.oid)}
                    >
                      <input
                        type='checkbox'
                        className='my_checkbox'
                        checked={selectedOids.includes(item.oid)}
                      />
                    </td>
                    <td>{index + 1}</td>
                    {/* <td>{item.mainSymptom || '-'}</td> */}
                    <td>{item.title || '-'}</td>
                    <td className='t-left pe-14px'>{item.content || '-'}</td>
                    <td>
                      {item.updateDt
                        ? dayjs(item.updateDt).format('YYYY-MM-DD')
                        : '-'}
                    </td>
                    <td className='pd-0px'>
                      <TotalBtn
                        btnText='수정'
                        className='color3 mini_table_btn h-30px w-60px'
                        onClick={() => handleModify(item)}
                      />
                    </td>
                  </tr>
                ),
              )
            ) : (
              <EmptyTr colSpan={6} />
            )}
          </tbody>
        </table>
      </div>
      <div className='flex_row_between'>
        <TotalBtn
          btnText='선택 삭제'
          className='line w-95px h-46px'
          onClick={handleDelete}
        />
        <TotalBtn
          btnText='주증상 건강 관리법'
          className='color1 w-155px h-46px'
          onClick={handleHealthManagementModal}
        />
      </div>
    </>
  );
};

export default Tab2;
