import React from 'react';

interface Props {
  data: any;
}

const Card = ({ data }: Props) => {
  return (
    <div className="myaccordion active">
      <div className="myaccordion_header">
        <div className="card_heading">보청기 판매</div>
        <div className="myaccordion_toolbar">
          <div className="me-20px txt_toolbar">
            인도완료 <span>1</span>건
          </div>
          <button className="btn btn-default p-0 ms-20px">
            <img
              className="m-0"
              src={
                process.env.PUBLIC_URL + '/assets/icons/myaccordion_btn_up.png'
              }
              alt=""
            />
          </button>
        </div>
      </div>
      <div className="myaccordion_content light">
        <table className="table table-bordered my_table mw-unset w-100">
          <colgroup>
            <col style={{ width: '100px' }} />
            <col style={{ width: '80px' }} />
            <col />
            <col style={{ width: '118px' }} />
          </colgroup>
          <thead>
            <tr>
              <th>인도완료일</th>
              <th>고객명</th>
              <th>상품명</th>
              <th>시리얼 번호</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="text-center">2024.11.14</td>
              <td className="text-center">허성기</td>
              <td>Starkey Picasso 1000 CIC</td>
              <td className="text-center">8719182223​</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Card;
