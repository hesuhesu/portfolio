import React from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';
import QuillEditorUc from '../../../common/components/quill-editor/QuillEditorUc';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const QnARegisterPublish = () => {
  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNavPublish
          menu1='커뮤니티'
          menu2='Q&A'
          showMenu3
          menu3='작성'
        />
        <section className='page_contents_wrap'>
          <article className='flex_row g-25px mb-20px'>
            <div className='input_group mb-0px w-fit'>
              <span className='mb-25px'>분류</span>
              <SelectBoxPublish className='w-150px ' />
            </div>
            <div className='input_group mb-0px'>
              <span>제목</span>
              <input
                type='text'
                className='my_input title_input'
                placeholder='제목을 입력해주세요.'
              />
            </div>
          </article>
          <div className='input_group mb-25px'>
            <span className='mb-15px'>본문</span>
            <div className='text_editor_wrap mh-450px'>
              **게시판 에디터 영역
            </div>
            <div className='checkbox_group mt-15px mb-20px'>
              <input type='checkbox' className='my_checkbox' id='op1' />
              <label htmlFor='op1' className='login_label f-666'>
                비밀글 작성
              </label>
            </div>
            <span className='mb-15px'>첨부파일</span>
            <div className='file_upload_wrap mb-15px pointer'>
              <button className='file_add'>
                <img
                  alt='icon'
                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/file_upload_icon.svg`}
                  className=''
                />
              </button>
              <span>파일을 첨부해주세요.</span>
            </div>
            <div className='comment_file_sec2'>
              <span>첨부파일</span>
              <ul className='comment_file_list'>
                <li>
                  <div className='add_text'>
                    비밀댓글1.jpg
                    <button className='delete_icon' />
                  </div>
                </li>
                <li>
                  <div className='add_text'>
                    비밀댓글2.jpg
                    <button className='delete_icon' />
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className='flex_row_between'>
            <TotalBtnPublish btnText='목록' className='line w-95px h-46px' />

            <div className='flex_row g-8px'>
              <TotalBtnPublish btnText='취소' className='line w-95px h-46px' />
              <TotalBtnPublish
                btnText='등록'
                className='color1 color1_2 w-92px h-46px'
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default QnARegisterPublish;
