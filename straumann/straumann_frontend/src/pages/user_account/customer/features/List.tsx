import TotalBtn from '../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { PaginationMain } from '../../../../common/components/pagination/PaginationMain';
import { useModal } from '../../../../common/hooks/useModal';
import MasterFileUploadModal from '../../../../common/mod/MasterFileUploadModal';
import { downloadPublicFile } from '../../../../common/utils/downloadPublicFile';
import { formatPhoneNumber } from '../../../../common/utils/formatPhoneNumber';
import { useDeleteManageAuthVendor } from '../../../../hooks/계정관리/useDeleteManageAuthVendor';
import {
  GetManageAuthVendorApiForm,
  GetManageAuthVendorForm,
  GetManageAuthVendorFormList,
} from '../../../../interfaces/계정관리';
import ModifyModal from '../mod/ModifyModal';
import RegisterModal from '../mod/RegisterModal';

const List = ({
  searchParams,
  GetManageAuthVendor,
  selectedCodes,
  setSelectedCodes,
}: {
  searchParams: GetManageAuthVendorApiForm;
  GetManageAuthVendor: GetManageAuthVendorForm;
  selectedCodes: Set<string>;
  setSelectedCodes: React.Dispatch<React.SetStateAction<Set<string>>>;
}) => {
  const { handleModal } = useModal();

  const { mutate: deleteManageAuthVendor } = useDeleteManageAuthVendor();

  const handleCheck = (code: string, checked: boolean) => {
    setSelectedCodes((prev) => {
      const newSet = new Set(prev);
      if (checked) newSet.add(code);
      else newSet.delete(code);
      return newSet;
    });
  };

  const handleAllCheck = (checked: boolean) => {
    setSelectedCodes((prev) => {
      const newSet = new Set(prev);

      currentPageCodes.forEach((code) => {
        if (checked) newSet.add(code);
        else newSet.delete(code);
      });

      return newSet;
    });
  };

  const currentPageCodes =
    GetManageAuthVendor?.list?.map((item) => item.code) ?? [];

  const isAllChecked =
    currentPageCodes.length > 0 &&
    currentPageCodes.every((code) => selectedCodes.has(code));

  const handleMasterFileUploadModal = () => {
    handleModal({
      isOpen: true,
      title: '마스터 파일 등록',
      className: 'm_md',
      contents: <MasterFileUploadModal depth={1} mode='customer' />,
      type: '',
      depth: 1,
    });
  };

  const handleDownloadBalanceSample = async () => {
    await downloadPublicFile('사용자 계정 마스터 파일 샘플.xlsx');
  };

  const handleDelete = () => {
    if (selectedCodes.size === 0) {
      handleModal({
        isOpen: true,
        contents: '삭제할 계정을 선택해주세요.',
        type: 'alert',
        depth: 1,
        callback: () => {},
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: '선택한 계정을 삭제하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        deleteManageAuthVendor(
          Array.from(selectedCodes).map((code) => ({ code })),
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                setSelectedCodes(new Set());
              }
            },
          },
        );
      },
    });
  };

  const handleRegisterModal = () => {
    handleModal({
      isOpen: true,
      title: `사용자 계정 등록`,
      className: 'm_md',
      contents: <RegisterModal depth={1} />,
      type: '',
      depth: 1,
    });
  };
  const handleModifyModal = (item: GetManageAuthVendorFormList) => {
    handleModal({
      isOpen: true,
      title: `사용자 계정 수정`,
      className: 'm_md',
      contents: <ModifyModal depth={1} data={item} />,
      type: '',
      depth: 1,
    });
  };

  return (
    <>
      <section className='main_contents'>
        <div className='flex_row_between'>
          <div className='sub_title_sec'>
            <h5 className='sub_title'>목록</h5>
            <p className='total mb-10px'>
              검색기록{' '}
              <b className='point'>{GetManageAuthVendor?.totalCount ?? 0}</b>건
            </p>
          </div>
          <div className='flex_row_center g-8px'>
            <TotalBtn
              className='grey2 excel'
              btnText='샘플 다운로드'
              onClick={handleDownloadBalanceSample}
            />
            <TotalBtn
              className='black'
              btnText='+ 마스터 파일 등록'
              onClick={handleMasterFileUploadModal}
            />
          </div>
        </div>
        <>
          <table className='my_table web mb-25px'>
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: '70px' }} />
              <col style={{ width: '13.65%' }} />
              <col style={{ width: '14.39%' }} />
              <col style={{ width: '9.93%' }} />
              <col style={{ width: '9.93%' }} />
              <col style={{ width: '13.65%' }} />
              <col />
              <col style={{ width: '9.93%' }} />
            </colgroup>
            <thead>
              <tr>
                <th>
                  <div className='flex_center_center'>
                    <input
                      type='checkbox'
                      name=''
                      id=''
                      className='my_checkbox'
                      checked={isAllChecked}
                      onChange={(e) => handleAllCheck(e.target.checked)}
                    />
                  </div>
                </th>
                <th>No.</th>
                <th>거래처 코드</th>
                <th>거래처명</th>
                <th>대표자</th>
                <th>담당자</th>
                <th>연락처</th>
                <th>메일주소</th>
                <th>수정</th>
              </tr>
            </thead>
            <tbody>
              {GetManageAuthVendor?.list?.length > 0 ? (
                GetManageAuthVendor?.list?.map((item, index) => (
                  <tr
                    className='pointer'
                    key={item.code}
                    onClick={(e) =>
                      handleCheck(item.code, !selectedCodes.has(item.code))
                    }
                  >
                    <td>
                      <input
                        type='checkbox'
                        name=''
                        id=''
                        className='my_checkbox'
                        checked={selectedCodes.has(item.code)}
                      />
                    </td>
                    <td>
                      {index +
                        1 +
                        (searchParams.page! - 1) * searchParams.size!}
                    </td>
                    <td>{item.code ? item.code : '-'}</td>
                    <td className='t-left'>{item.name ? item.name : '-'}</td>
                    <td>{item.representative ? item.representative : '-'}</td>
                    <td>
                      {item.personInChargeName ? item.personInChargeName : '-'}
                    </td>
                    <td>
                      {item.contact ? formatPhoneNumber(item.contact) : '-'}
                    </td>
                    <td className='t-left '>
                      {item.uemail ? item.uemail : '-'}
                    </td>
                    <td className='pd-0px'>
                      <TotalBtn
                        className='grey3 w-48px h-28px f-14px m-auto'
                        btnText='수정'
                        onClick={(e) => {
                          e.stopPropagation();
                          handleModifyModal(item);
                        }}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={9} />
              )}
            </tbody>
          </table>
          <div className='contents_bottom_wrap'>
            <div className='web-bottom_btns_wrap left'>
              <TotalBtn
                className='grey1'
                btnText='선택 삭제'
                onClick={handleDelete}
              />
            </div>

            <PaginationMain
              totalCount={GetManageAuthVendor?.totalCount ?? 0}
              limit={Number(searchParams?.size)}
            />

            <div className='web-bottom_btns_wrap right'>
              <TotalBtn
                className='black'
                btnText='+ 고객 계정 등록'
                onClick={handleRegisterModal}
              />
            </div>
          </div>
        </>
      </section>
    </>
  );
};

export default List;
