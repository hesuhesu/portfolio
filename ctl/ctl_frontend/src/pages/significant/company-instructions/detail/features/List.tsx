/**
 * @file 업체 지시사항 상세 본문
 * @description 삭제 · 수정 · 상세 표시
 * @apis DELETE /api/specials/company-instructions/{id}
 */
import { useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { useMenuPermission } from '../../../../../common/hooks/useMenuPermission';
import { useDeleteSpecialsCompanyInstructionsId } from '../../../../../hooks/업체지시사항/useDeleteSpecialsCompanyInstructionsId';
import {
  COMPANY_INSTRUCTIONS_QUERY_KEY,
  formatCreatedAt,
  getAuthorName,
} from '../../utils/companyInstructionsUtils';
import { useCompanyInstructionDetail } from '../hooks/useCompanyInstructionDetail';

const List = () => {
  const { canEdit, canDelete } = useMenuPermission(4);
  const { id } = useParams<{ id: string }>();
  const { handleModal, closeModal } = useModal();
  const qc = useQueryClient();
  const { goToNavigation } = useGoToNavigation();
  const { item, isReady } = useCompanyInstructionDetail(id);
  const { mutate: deleteInstruction } =
    useDeleteSpecialsCompanyInstructionsId(1);

  const handleDelete = () => {
    if (!id) return;

    handleModal({
      isOpen: true,
      contents: '선택하신 항목을 삭제하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        deleteInstruction(
          { id },
          {
            onSuccess: (res) => {
              if (res?.data?.code !== '0000') return;
              qc.invalidateQueries({
                queryKey: [COMPANY_INSTRUCTIONS_QUERY_KEY],
              });
              closeModal(1);
              goToNavigation('significant/company-instructions', {}, false);
            },
          },
        );
      },
    });
  };

  const handleModify = () => {
    goToNavigation(`significant/company-instructions/modify/${id}`, {}, false);
  };

  return (
    <section className='contents_sec maxw-1200px'>
      <div className='contents_header'>
        <p className='c_header_title'>업체 지시사항 상세</p>
      </div>
      <div className='contents_sec_main'>
        <div className='table_wrap table_border'>
          <table className='my_table col_table'>
            <colgroup>
              <col style={{ width: '140px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>지시사항 ID</th>
                <td>{isReady ? (item?.instructionId ?? '-') : '-'}</td>
              </tr>
              <tr>
                <th>작성자</th>
                <td>{isReady ? getAuthorName(item) : '-'}</td>
              </tr>
              <tr>
                <th>작성일자</th>
                <td>{isReady ? formatCreatedAt(item?.createdAt) : '-'}</td>
              </tr>
              <tr>
                <th>제목</th>
                <td>{isReady ? (item?.title ?? '-') : '-'}</td>
              </tr>
              <tr className='ver_top h-300px'>
                <th>내용</th>
                <td>{isReady ? (item?.content ?? '-') : '-'}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className='flex_end g-10px mt-20px'>
          {canDelete && (
            <TotalBtn btnText='삭제' className='red' onClick={handleDelete} />
          )}
          {canEdit && (
            <TotalBtn
              btnText='수정'
              className='grey1'
              onClick={handleModify}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default List;
