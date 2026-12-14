import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const AdminNoticeDetailPublish = () => {
  const [isReplyVisible, setIsReplyVisible] = useState(true);

  return (
    <div className='common_page_wrap2'>
      <PageLocalNavPublish
        menu1='커뮤니티'
        menu2='공지사항'
        showMenu3
        menu3='상세 조회'
      />
      <section className='page_contents_wrap mb-22px'>
        <article className='board_title_wrap'>
          <h4>
            필독) 천사일지 업데이트 및 주의점
            <span className='comment_count'>[15]</span>
          </h4>
          <div className='board_title_sub mt-20px'>
            <div className='left'>
              <span>관리자</span>
              <span>
                <b>2024.04.20</b> 08:31
              </span>
              <span>
                댓글<b>15</b>
              </span>
            </div>
            <div className='right'>
              <ul className='file_list'>
                <li>일괄등록 양식 다운로드(학생등록)2.xls</li>
                <li>일괄등록 양식 다운로드(학생등록)1.xls</li>
              </ul>
              <span>첨부파일</span>
            </div>
          </div>
        </article>
        <article className='board_body'>
          <p>
            2인배치 학교의 증가로 사용량이 급증하고 있어 이용이 원활하지
            않습니다.
            <br />
            전년 사용량의 약 120%를 수용할 수 있도록 사전 대비하였으나
            <br />
            사용량이 급증하여 시스템을 재설정중입니다.
            <br />
            <br />
            시스템이 정상화 되도록 조속히 조치하겠습니다.
            <br />
            이용에 불편을 드려 죄송합니다.
            <br />
            <br />
            천사일지 관리팀 드림
          </p>
        </article>
      </section>
      <section className='page_contents_wrap mb-25px'>
        <h3 className='title mb-25px'>댓글</h3>
        <div className='board_comment_list_wrap'>
          <ul className='comment_list'>
            <li>
              <div className='comment_header'>
                <div className='writer_info'>
                  <span>이민주</span>
                  <span>
                    <b>2024.04.20</b> 08:31
                  </span>
                  <div className='edit_btns_wrap'>
                    <button>수정</button>
                    <button>삭제</button>
                  </div>
                </div>

                <button className='reply_btn color2'>답글</button>
              </div>
              <div className='comment_body'>
                <p>
                  최근 code500error 뜨면서 등록이 순조롭지 않습니다. 해결
                  부탁드립니다. 최근 code500error 뜨면서 등록이 순조롭지
                  않습니다. 해결 부탁드립니다. 최근 code500error 뜨면서 등록이
                  순조롭지 않습니다. 해결 부탁드립니다.
                  <br />
                  최근 code500error 뜨면서 등록이 순조롭지 않습니다. 해결
                  부탁드립니다.
                </p>
                <div className='comment_file_sec'>
                  <span>첨부파일</span>
                  <ul className='comment_file_list'>
                    <li>errorcode확인1.jpg</li>
                    <li>errorcode확인2.jpg</li>
                  </ul>
                </div>
              </div>
              <ul className='reply_sec'>
                <li className='reply_list'>
                  <div className='comment_header'>
                    <div className='writer_info'>
                      <span>관리자</span>
                      <span>
                        <b>2024.04.20</b> 08:31
                      </span>
                      <div className='edit_btns_wrap'>
                        <button>수정</button>
                        <button>삭제</button>
                      </div>
                    </div>
                    <button
                      className='reply_show'
                      onClick={() => setIsReplyVisible(!isReplyVisible)}
                    />
                  </div>
                  {isReplyVisible && (
                    <div className='comment_body mt-15px'>
                      <p>
                        통화 후 바로 확인 안내 드립니다. 회신 결과 지금 메일
                        보냈습니다.
                      </p>
                    </div>
                  )}
                </li>
              </ul>
            </li>
            <li>
              <div className='comment_header'>
                <div className='writer_info'>
                  <span>이민주</span>
                  <span>
                    <b>2024.04.20</b> 08:31
                  </span>
                  <div className='edit_btns_wrap'>
                    <button>수정</button>
                    <button>삭제</button>
                  </div>
                </div>

                <button className='reply_btn color2'>답글</button>
              </div>
              <div className='comment_body'>
                <p className='locked'>
                  이용 중 오류가 발생하는데 해결 부탁드려요.
                </p>
              </div>
            </li>
          </ul>
          <div className='comment_write_sec'>
            <div className='textarea_wrap'>
              <textarea
                className='my_textarea'
                placeholder='게시글 작성 시 상대방을 배려하는 댓글 부탁드려요^^'
              ></textarea>
              <div className='checkbox_group mt-15px mb-20px'>
                <input type='checkbox' className='my_checkbox' id='op1' />
                <label htmlFor='op1' className='login_label f-666'>
                  비밀댓글
                </label>
              </div>
              <div className='flex_row_between'>
                <div className='comment_file_sec2'>
                  <span>첨부파일</span>
                  <ul className='comment_file_list'>
                    <li>비밀댓글1.jpg</li>
                    <li>비밀댓글2.jpg</li>
                  </ul>
                </div>
                <div className='flex_row g-10px'>
                  <TotalBtnPublish
                    btnText='파일첨부'
                    className='color2 w-92px h-44px'
                  />
                  <TotalBtnPublish
                    btnText='등록'
                    className='color1 color1_2 w-92px h-44px'
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className='flex_row_between'>
        <div className='flex_row g-8px'>
          <TotalBtnPublish btnText='목록' className='line w-95px h-46px' />
          <TotalBtnPublish btnText='삭제' className='line w-95px h-46px' />
        </div>
        <TotalBtnPublish btnText='수정' className='line w-95px h-46px' />
      </div>
    </div>
  );
};

export default AdminNoticeDetailPublish;
