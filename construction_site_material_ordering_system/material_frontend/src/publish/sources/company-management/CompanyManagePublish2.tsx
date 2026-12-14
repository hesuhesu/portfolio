import { useState } from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const CompanyManagePublish2 = () => {
  const [isActive, setIsActive] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false); // 수정 모드 상태 추가

  const handleToggleStatus = () => {
    setIsActive(!isActive);
  };

  const handleEditToggle = () => {
    setIsEditMode(!isEditMode);
  };

  return (
    <>
      <div className='main_contents_sec'>
        <section className='main_contents'>
          <h3 className='title mb-20px mt-5px'>기본 정보</h3>
          <div className='table_wrap mb-16px'>
            <table
              className='my_table web_table col_table c-left'
              style={{ minWidth: '100%' }}
            >
              <colgroup>
                <col style={{ width: '140px' }} />
                <col style={{ width: '' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>
                    회사명<span className='required'>*</span>
                  </th>
                  <td>
                    {isEditMode ? (
                      <input type='text' className='my_input' />
                    ) : (
                      <span>회사 A</span>
                    )}
                  </td>
                  <th>상태</th>
                  <td>
                    <span className='status m-0 a'>활성</span>
                  </td>
                </tr>
                <tr>
                  <th>회사코드</th>
                  <td>
                    {isEditMode ? (
                      <input type='text' className='my_input' />
                    ) : (
                      <span>CO_251013001</span>
                    )}
                  </td>
                  <th>등록일</th>
                  <td>2025.10.13</td>
                </tr>
                <tr>
                  <th>
                    대표자<span className='required'>*</span>
                  </th>
                  <td>
                    {isEditMode ? (
                      <input type='text' className='my_input' />
                    ) : (
                      <span>홍길동</span>
                    )}
                  </td>
                  <th>연락처</th>
                  <td>
                    {isEditMode ? (
                      <input type='text' className='my_input' />
                    ) : (
                      <span>010-1234-5678</span>
                    )}
                  </td>
                </tr>
                <tr>
                  <th>사업자 등록번호</th>
                  <td>
                    {isEditMode ? (
                      <input type='text' className='my_input' />
                    ) : (
                      <span>316-07-43788</span>
                    )}
                  </td>
                  <th>이메일</th>
                  <td>
                    {isEditMode ? (
                      <input type='text' className='my_input' />
                    ) : (
                      <span>hongil@gmail.com</span>
                    )}
                  </td>
                </tr>
                <tr>
                  <th rowSpan={2}>주소</th>
                  <td colSpan={3}>
                    <div className='flex_row_center g-10px'>
                      {isEditMode ? (
                        <>
                          <span>
                            <input type='text' className='my_input w-88px' />
                          </span>
                          <TotalBtnPublish
                            btnText='주소 찾기'
                            className='color1 h-36px'
                          />
                          <input type='text' className='my_input' />
                        </>
                      ) : (
                        <>
                          <span>06314</span>
                          <TotalBtnPublish
                            btnText='주소 찾기'
                            className='color1 h-36px'
                          />
                          <p>서울 금천구 가산디지털1로 168</p>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td colSpan={3}>
                    {isEditMode ? (
                      <input type='text' className='my_input' />
                    ) : (
                      <span>우림라이온스 C동 1509호</span>
                    )}
                  </td>
                </tr>
                <tr>
                  <th>비고</th>
                  <td colSpan={3}>
                    {isEditMode ? (
                      <input type='text' className='my_input' />
                    ) : (
                      <span>참고사항</span>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className='flex_end g-8px'>
            {isEditMode ? (
              <>
                <TotalBtnPublish
                  btnText='취소'
                  className='grey1'
                  onClick={handleEditToggle}
                />
                <TotalBtnPublish btnText='저장' className='color1' />
              </>
            ) : (
              <>
                {isActive ? (
                  <TotalBtnPublish
                    btnText='활성화'
                    className='color3 w-88px'
                    onClick={handleToggleStatus}
                  />
                ) : (
                  <TotalBtnPublish
                    btnText='비활성화'
                    className='grey2 w-88px'
                    onClick={handleToggleStatus}
                  />
                )}
                <TotalBtnPublish
                  btnText='수정'
                  className='grey1'
                  onClick={handleEditToggle}
                />
              </>
            )}
          </div>
        </section>
      </div>
    </>
  );
};

export default CompanyManagePublish2;
