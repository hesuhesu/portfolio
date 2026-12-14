import { useState } from 'react';
import { useParams } from 'react-router-dom';
import TotalBtn from '../../../../../common/components/button/TotalBtn';

const List = () => {
  const { id } = useParams<{ id: string }>();

  const [isActive, setIsActive] = useState<boolean>(false);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);

  const handleToggleStatus = () => {
    setIsActive(!isActive);
  };

  const handleEditToggle = () => {
    setIsEditMode(!isEditMode);
  };

  return (
    <>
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
                  대표 관리자<span className='required'>*</span>
                </th>
                <td colSpan={3}>
                  {isEditMode ? (
                    <input type='text' className='my_input' />
                  ) : (
                    <span>홍길동</span>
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
                        <TotalBtn
                          btnText='주소 찾기'
                          className='color1 h-36px'
                        />
                        <input type='text' className='my_input' />
                      </>
                    ) : (
                      <>
                        <span>06314</span>
                        <TotalBtn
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
              <TotalBtn
                btnText='취소'
                className='grey1'
                onClick={handleEditToggle}
              />
              <TotalBtn btnText='저장' className='color1' />
            </>
          ) : (
            <>
              {isActive ? (
                <TotalBtn
                  btnText='활성화'
                  className='color3 w-88px'
                  onClick={handleToggleStatus}
                />
              ) : (
                <TotalBtn
                  btnText='비활성화'
                  className='grey2 w-88px'
                  onClick={handleToggleStatus}
                />
              )}
              <TotalBtn
                btnText='수정'
                className='grey1'
                onClick={handleEditToggle}
              />
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default List;
