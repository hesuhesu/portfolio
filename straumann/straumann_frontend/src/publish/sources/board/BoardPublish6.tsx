import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../common/components/modal/BasicModalPublish';

const BoardPublish6 = () => {
  return (
    <>
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText='게시글을 수정하시겠습니까?'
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
                  value={'임플란트 시술 전 꼭 알아야 할 사항'}
                />
              </td>
            </tr>
            <tr>
              <th>첨부파일</th>
              <td>
                <div className='file_upload_sec mb-10px'>
                  <p>
                    업로드할 파일을 끌어다 놓거나
                    <span className='point'>찾아보기</span>
                  </p>
                </div>
                <div className='board_file_wrap'>
                  <a className='board_file'>
                    <span>file001.xls</span>
                    <button className='file_del_btn' />
                  </a>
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
                  value={`임플란트 시술 전 꼭 알아야 할 사항 \n\n임플란트 시술은 치아를 대체하는 효과적인 치료 방법이지만, 시술 전 충분한 정보와 준비가 필요합니다.\n먼저 본인의 잇몸 상태와 뼈의 양이 임플란트 식립에 적합한지 정확한 진단을 받는 것이 중요합니다. \n 이를 위해 X-ray나 CT 촬영 등을 통해 구강 구조를 정밀하게 확인하게 됩니다.\n\n또한 당뇨, 고혈압, 골다공증 등 전신 질환이 있는 경우 시술 가능 여부를 의료진과 충분히 상담해야 합니다. \n 시술 전에는 흡연과 음주를 줄이는 것이 좋으며, 이는 회복 속도와 임플란트의 성공률에도 영향을 줄 수 있습니다. \n복용 중인 약이 있다면 반드시 의료진에게 미리 알리는 것이 중요합니다. 특히 항응고제와 같은 약물은 시술 과정에 영향을 줄 수 있기 때문입니다. \n 임플란트는 시술 후 관리가 매우 중요한 치료이므로, 정기적인 치과 방문이 필요하다는 점도 미리 인지해야 합니다. \n\n 단순히 식립만으로 끝나는 것이 아니라, 잇몸 회복 기간과 보철물 장착까지 일정 시간이 소요될 수 있습니다. \n 개인의 구강 상태에 따라 치료 기간은 달라질 수 있으며, 이 부분에 대한 충분한 설명을 듣고 진행하는 것이 좋습니다. \n 또한 비용, 치료 기간, 유지 관리 방법 등을 사전에 확인하여 본인에게 맞는 치료 계획을 세우는 것이 중요합니다. \n 경험이 풍부한 의료진과 충분한 상담을 통해 궁금한 점을 해소한 뒤 시술을 결정하는 것이 만족도를 높이는 데 도움이 됩니다. \n 마지막으로 시술 전 구강 위생을 철저히 관리하는 습관을 들이면 수술 후 회복에도 긍정적인 영향을 줄 수 있습니다.`}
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

export default BoardPublish6;
