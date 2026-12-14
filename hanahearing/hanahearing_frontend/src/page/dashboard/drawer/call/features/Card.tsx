import React from 'react';

interface Props {
  data: any;
}

const Card = ({ data }: Props) => {
  return (
    <li>
      <button className="btn btn-default p-0 float-end">
        <img
          className="m-0"
          src={process.env.PUBLIC_URL + '/assets/icons/icon-del-phonebar.png'}
          alt=""
        />
      </button>
      <div className="phonebar_body">
        <div className="d-flex align-items-center">
          <img
            src={process.env.PUBLIC_URL + '/assets/icons/icon-phone-red.png'}
            alt=""
          />
          <div className="phonebar_content">
            <div>미등록번호</div>
            <div>010-7208-2510</div>
          </div>
        </div>
        <button className="btn btn-dark w-54px btn_xs color2 mb-3px me-7px">
          등록
        </button>
      </div>
    </li>
  );
};

export default Card;
