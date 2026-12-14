import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import { usePostManageAuthSales } from '../../../../hooks/계정관리/usePostManageAuthSales';
import {
  defaultPostManageAuthSalesApiForm,
  PostManageAuthSalesApiForm,
} from '../../../../interfaces/계정관리';

const RegisterModal = ({ depth }: { depth: number }) => {
  const { handleModal, resetModal } = useModal();
  const { handleSubmit, register } = useForm<PostManageAuthSalesApiForm>({
    defaultValues: defaultPostManageAuthSalesApiForm,
  });

  const { mutate: postManageAuthSales } = usePostManageAuthSales();

  const handleClose = () => resetModal(depth);

  const onSubmit = (data: PostManageAuthSalesApiForm) => {
    if (data?.name?.trim() === '' || data?.sgrp?.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '필수 입력 항목을 모두 입력해주세요.',
        type: 'alert',
        depth: depth + 1,
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: '계정을 등록하시겠습니까?',
      type: 'select',
      depth: depth + 1,
      callback: () => {
        postManageAuthSales(data, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              resetModal(depth);
            }
          },
        });
      },
    });
  };

  return (
    <>
      <section className='modal_body'>
        <table className='my_table col_table'>
          <colgroup>
            <col style={{ width: '140px' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>분류</th>
              <td className='t-left'>직원</td>
            </tr>
            <tr>
              <th>직무</th>
              <td className='t-left'>영업팀원</td>
            </tr>
            <tr>
              <th>
                아이디<span className='required'>*</span>
              </th>
              <td className='t-left'>
                <input type='text' className='my_input' {...register('sgrp')} />
              </td>
            </tr>
            <tr>
              <th>
                담당자<span className='required'>*</span>
              </th>
              <td className='t-left'>
                <input type='text' className='my_input' {...register('name')} />
              </td>
            </tr>
          </tbody>
        </table>
      </section>
      <footer className='modal_footer'>
        <div className='flex_end'>
          <div className='flex_row_center g-8px'>
            <TotalBtn btnText='취소' className='grey1' onClick={handleClose} />
            <TotalBtn
              btnText='저장'
              className='color1'
              onClick={handleSubmit(onSubmit)}
            />
          </div>
        </div>
      </footer>
    </>
  );
};

export default RegisterModal;
