/**
 * @file 업체 지시사항 등록 폼
 * @apis POST /api/specials/company-instructions
 */
import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import { useMenuPermission } from '../../../../../common/hooks/useMenuPermission';
import type { PostSpecialsCompanyInstructionsApiForm } from '../../../../../interfaces/업체지시사항';

const Table = ({
  onSubmit,
  onCancel,
  isPending,
}: {
  onSubmit: () => void;
  onCancel: () => void;
  isPending: boolean;
}) => {
  const { canEdit } = useMenuPermission(4);
  const { register } = useFormContext<PostSpecialsCompanyInstructionsApiForm>();

  return (
    <section className='contents_sec maxw-1200px'>
      <div className='contents_header'>
        <p className='c_header_title'>업체 지시사항 등록</p>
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
                <td>
                  <input
                    type='text'
                    className='my_input'
                    {...register('instructionId', { required: true })}
                  />
                </td>
              </tr>
              <tr>
                <th>제목</th>
                <td>
                  <input
                    type='text'
                    className='my_input'
                    {...register('title', { required: true })}
                  />
                </td>
              </tr>
              <tr className='ver_top'>
                <th>내용</th>
                <td className='ptb-4px'>
                  <textarea
                    className='my_textarea board minh-290px'
                    {...register('content', { required: true })}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className='flex_end g-10px mt-20px'>
          <TotalBtn
            btnText='취소'
            className='lightgrey'
            onClick={onCancel}
          />
          {canEdit && (
            <TotalBtn
              btnText='저장'
              className='color1'
              type='button'
              onClick={onSubmit}
              disabled={isPending}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default Table;
