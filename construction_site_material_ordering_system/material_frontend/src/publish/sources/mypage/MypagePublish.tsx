import { useState } from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';

const MypagePublish = () => {
  const [isEditing, setIsEditing] = useState(false);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };
  return (
    <>
      <div className='main_contents_sec'>
        <section className='main_filter mb-16px'>
          <article className='user_info_wrap mr-4px'>
            <b>홍길동</b>
            <span>2024.10.13</span>
            <span className='user_mail'>hongildong@gmail.com</span>
            <span className='user_phone'>010-1234-5678</span>
          </article>
          <div className='sc_input_wrap w-260px'>
            <input
              type='text'
              className='my_input search_input'
              placeholder='현장코드/현장명'
            />
            <button className='search-btn-icon' />
          </div>
          <input
            type='text'
            className='my_input w-140px'
            placeholder='대표자명'
          />
          {isEditing ? (
            <button className='confirm-btn' onClick={handleEditToggle} />
          ) : (
            <button className='edit-btn' onClick={handleEditToggle} />
          )}
        </section>
        <section className='main_contents'>
          <div className='flex_row_between_center mb-14px'>
            <h3 className='title'>
              소속현장<span className='point'>12</span>건
            </h3>
            <TotalBtnPublish btnText='현장 검색' className='color1' />
          </div>
          <div className='table_wrap mb-16px'>
            <table className='my_table web_table'>
              <colgroup>
                <col style={{ width: '60px' }} />
                <col />
                <col style={{ width: '275px' }} />
                <col style={{ width: '275px' }} />
                <col style={{ width: '250px' }} />
                <col style={{ width: '160px' }} />
                <col style={{ width: '160px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>현장</th>
                  <th>직무</th>
                  <th>팀</th>
                  <th>권한</th>
                  <th>상태</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className='t-left'>현장A</td>
                  <td>회사 직무</td>
                  <td>1팀</td>
                  <td>현장관리자</td>
                  <td>
                    <span className='status d'>거절</span>
                  </td>
                  <td>
                    <TotalBtnPublish
                      btnText='입장'
                      className='color3 m-auto'
                      disabled
                    />
                  </td>
                </tr>
                <tr>
                  <td>2</td>
                  <td className='t-left'>현장A</td>
                  <td>회사 직무</td>
                  <td>1팀</td>
                  <td>현장관리자</td>
                  <td>
                    <span className='status b'>대기</span>
                  </td>
                  <td>
                    <TotalBtnPublish
                      btnText='입장'
                      className='color3 m-auto'
                      disabled
                    />
                  </td>
                </tr>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((item) => (
                  <tr>
                    <td>{item + 3}</td>
                    <td className='t-left'>현장A</td>
                    <td>회사 직무</td>
                    <td>1팀</td>
                    <td>현장관리자</td>
                    <td>
                      <span className='status a'>승인</span>
                    </td>
                    <td>
                      <TotalBtnPublish
                        btnText='입장'
                        className='color3 m-auto'
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <PaginationPublish />
        </section>
      </div>
    </>
  );
};

export default MypagePublish;
