import TotalBtn from '../../../../common/components/button/TotalBtn';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import { useModal } from '../../../../common/hooks/useModal';
import { formatPhoneNumber } from '../../../../common/utils/format';
import { useDeleteCompanyId } from '../../../../hooks/업체관리/useDeleteCompanyId';
import { useGetCompanyId } from '../../../../hooks/업체관리/useGetCompanyId';
import { GetCompanyFormContents } from '../../../../interfaces/업체관리';
import ModifyBusinessModal from '../mod/ModifyBusinessModal';

const BusinessInfo = ({
  selectCompany,
  setSelectCompany,
}: {
  selectCompany: GetCompanyFormContents | null;
  setSelectCompany: React.Dispatch<
    React.SetStateAction<GetCompanyFormContents | null>
  >;
}) => {
  const { canEdit, canDelete } = useMenuPermission(9);
  const { handleModal, closeModal } = useModal();

  const { data: getCompanyId } = useGetCompanyId({
    id: String(selectCompany?.id),
  });

  const { mutate: deleteCompanyId } = useDeleteCompanyId();

  // 수정
  const handleModifyBusinessModal = () => {
    handleModal({
      isOpen: true,
      className: 'm_md',
      title: '업체 수정',
      contents: <ModifyBusinessModal depth={1} getCompanyId={getCompanyId} />,
      type: '',
      depth: 1,
    });
  };

  // 삭제
  const handleDeleteBusinessModal = () => {
    handleModal({
      isOpen: true,
      contents: `\`${selectCompany?.name ?? '업체명 없음'}\` 업체를 삭제하시겠습니까?`,
      type: 'select',
      depth: 1,
      callback: () => {
        deleteCompanyId(
          { id: String(selectCompany?.id) },
          {
            onSuccess: (res) => {
              closeModal(1);
              setSelectCompany(null);
            },
          },
        );
      },
    });
  };

  return (
    <>
      <div className='contents_header ptb-17px'>
        <div className='flex_row_center g-14px'>
          <img
            alt='회사 icon'
            src={`${import.meta.env.VITE_BASE_URL}/assets/icons/ico_build.svg`}
            width={39}
            height={39}
          />
          <div className='flex_col g-6px'>
            <div className='flex_row_center g-10px'>
              <b className='f-700'>{getCompanyId?.name ?? '업체명 없음'}</b>
              <span className='status lightgrey'>
                {getCompanyId?.code ?? '코드 없음'}
              </span>
            </div>
            <div className='flex_row_center g-20px'>
              <span className='f-12px lh-140 t-grey'>
                사업자번호 ·{' '}
                <span className='f-12px'>
                  {getCompanyId?.businessNumber ?? '사업자번호 없음'}
                </span>
              </span>
              <span className='f-12px lh-140 t-grey'>
                담당자 ·{' '}
                <span className='f-12px'>
                  {getCompanyId?.manager ?? '담당자 없음'}
                </span>
              </span>
              <span className='f-12px lh-140 t-grey'>
                연락처 ·{' '}
                <span className='f-12px'>
                  {getCompanyId?.phone
                    ? formatPhoneNumber(getCompanyId.phone)
                    : '연락처 없음'}
                </span>
              </span>
              <span className='f-12px lh-140 t-grey'>
                이메일 ·{' '}
                <span className='f-12px'>
                  {getCompanyId?.email ?? '이메일 없음'}
                </span>
              </span>
            </div>
          </div>
        </div>
        <div className='flex_row_center g-10px'>
          {canEdit && (
            <TotalBtn
              btnText='수정'
              className='grey1'
              onClick={handleModifyBusinessModal}
            />
          )}
          {canDelete && (
            <TotalBtn
              btnText='삭제'
              className='red'
              onClick={handleDeleteBusinessModal}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default BusinessInfo;
