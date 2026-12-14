import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../common/components/modal/BasicModalPublish';

const BoardPublish4 = () => {
  return (
    <>
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText='게시글을 등록하시겠습니까?'
        showOneBtn={false}
        showTwoBtns
      />

      <h3 className='title'>게시판</h3>
      <section className='main_contents'>
        <h5 className='sub_title'>기본정보</h5>
        <table className='my_table col_table mb-20px'>
          <colgroup>
            <col style={{ width: '180px' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                제목<span className='required'>*</span>
              </th>
              <td>
                <input
                  type='text'
                  className='my_input'
                  placeholder='제목을 입력해주세요.'
                />
              </td>
            </tr>
            <tr>
              <th>첨부파일</th>
              <td>
                <div className='file_upload_sec'>
                  <p>
                    업로드할 파일을 끌어다 놓거나
                    <span className='point'>찾아보기</span>
                  </p>
                </div>
              </td>
            </tr>
            <tr>
              <th>
                내용<span className='required'>*</span>
              </th>
              <td>
                <textarea
                  name=''
                  id=''
                  className='my_textarea minh-540px'
                  placeholder='내용을 입력해 주세요.'
                ></textarea>
              </td>
            </tr>
          </tbody>
        </table>
        <div className='flex_end g-8px'>
          <TotalBtnPublish btnText='취소' className='grey1' />
          <TotalBtnPublish btnText='저장 ' className='color1' />
        </div>
      </section>
    </>
  );
};

export default BoardPublish4;
