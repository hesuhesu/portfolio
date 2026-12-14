import { useForm } from 'react-hook-form';
import { usePostInquiry } from '../../hooks/inquiry/usePostInquiry';
import {
  defaultPostInquiryApiForm,
  PostInquiryApiForm,
} from '../../interface/inquiry';
import ModalBtn from '../components/basic/ModalBtn';
import TotalBtn from '../components/button/TotalBtn';
import { useModal } from '../hooks/useModal';

// title = '이대리에게';
// modalClass = 'm_md';

const ToLeeModal = ({ experience }: { experience?: boolean }) => {
  const { handleModal, resetModal } = useModal();

  const form = useForm<PostInquiryApiForm>({
    defaultValues: defaultPostInquiryApiForm,
  });
  const mobileForm = useForm<PostInquiryApiForm>({
    defaultValues: defaultPostInquiryApiForm,
  });

  const { mutate: postInquiry } = usePostInquiry();

  const handleClose = () => resetModal(1);

  const onSubmit = (data: PostInquiryApiForm) => {
    if (
      !data.writerName?.trim() ||
      !data.writerEmail?.trim() ||
      !data.writerPhoneNumber?.trim() ||
      !data.content?.trim()
    ) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '모든 항목을 입력해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '',
      contents: '문의사항을 이대리에게 전달하시겠습니까?',
      type: 'select',
      depth: 2,
      callback: () => {
        if (!experience) postInquiry(data);
        else resetModal(1);
      },
    });
  };

  const onSubmitMobile = (data: PostInquiryApiForm) => {
    if (
      !data.writerName?.trim() ||
      !data.writerEmail?.trim() ||
      !data.writerPhoneNumber?.trim() ||
      !data.content?.trim()
    ) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '모든 항목을 입력해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '',
      contents: '문의사항을 이대리에게 전달하시겠습니까?',
      type: 'select',
      depth: 2,
      callback: () => {
        if (!experience) postInquiry(data);
        else resetModal(1);
      },
    });
  };

  return (
    <>
      <form className='pc_modal'>
        <section className='modal_body'>
          <div className='table_wrap'>
            <table className='my_table col_table modal_table'>
              <colgroup>
                <col style={{ width: '100px' }} />
                <col style={{ width: '' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>이름</th>
                  <td>
                    <input
                      type='text'
                      className='my_input'
                      placeholder='이름을 입력해주세요.'
                      {...form.register('writerName')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>연락처</th>
                  <td>
                    <input
                      type='text'
                      className='my_input'
                      placeholder='연락처를 입력해주세요.'
                      {...form.register('writerPhoneNumber')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>이메일</th>
                  <td>
                    <input
                      type='email'
                      className='my_input'
                      placeholder='이메일을 입력해주세요.'
                      {...form.register('writerEmail')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>내용</th>
                  <td>
                    <div className='my_textarea_wrap'>
                      <textarea
                        className='my_textarea mod'
                        placeholder='현장 개설 신청이나 불편함, 
개선 요청 등 다양한 의견들을 남겨주세요!'
                        style={{ minHeight: '288px' }}
                        {...form.register('content')}
                      ></textarea>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <footer className='modal_footer'>
          <div className='flex_row_between_center g-10px'>
            <ModalBtn btnText='취소' className='line' onClick={handleClose} />
            <ModalBtn
              btnText='확인'
              className='color1'
              onClick={form.handleSubmit(onSubmit)}
            />
          </div>
        </footer>
      </form>

      {/* 1024이하 mobile_modal display */}
      <form className='mobile_modal'>
        <section className='modal_body'>
          <input
            type='text'
            className='my_input mb-12px'
            placeholder='이름을 입력해주세요.'
            {...mobileForm.register('writerName')}
          />
          <input
            type='text'
            className='my_input mb-12px'
            placeholder='연락처를 입력해주세요.'
            {...mobileForm.register('writerPhoneNumber')}
          />
          <input
            type='email'
            className='my_input mb-12px'
            placeholder='이메일을 입력해주세요.'
            {...mobileForm.register('writerEmail')}
          />
          <div className='my_textarea_wrap'>
            <textarea
              className='my_textarea mod'
              placeholder='현장 개설 신청이나 불편함, 
개선 요청 등 다양한 의견들을 남겨주세요!'
              style={{ minHeight: '180px' }}
              {...mobileForm.register('content')}
            ></textarea>
          </div>
        </section>
        <footer className='modal_footer'>
          <div className='flex_end g-6px'>
            <TotalBtn btnText='취소' className='grey2' onClick={handleClose} />
            <TotalBtn
              btnText='확인'
              className='color1'
              onClick={mobileForm.handleSubmit(onSubmitMobile)}
            />
          </div>
        </footer>
      </form>
    </>
  );
};

export default ToLeeModal;
