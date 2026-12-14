import React, { useState } from 'react';
import { CustomerMiddleConsultationType } from '../../interface';
import EditorView from '../../../../../../common/component/editor/EditorView';
import dayjs from 'dayjs';

interface Props {
  card: CustomerMiddleConsultationType;
  btnModify?: (card: CustomerMiddleConsultationType) => any;
  btnDelete?: (card: CustomerMiddleConsultationType) => any;
  showCustomerButton?: boolean;
  hideEditButton?: boolean;
}

export default function CardConsultation({
  card,
  btnModify,
  btnDelete,
  showCustomerButton = false,
  hideEditButton = false,
}: Props) {
  const [toggleDelButton, setToggleDelButton] = useState(false);
  const btnGoToCustomerPage = () => {
    if (card) {
      const url = `${process.env.PUBLIC_URL}/customer/management/${card.customerId}?c=${card.consultationId ?? ''}`;
      window.open(url, '_blank');
    }
  };

  return (
    <div className="card mycard blue mt-20px">
      <div className="card-body">
        {showCustomerButton && (
          <button
            className="btn btn-rounded btn-dark w-190px btn_xs btn_floating_top lg f-12"
            onClick={btnGoToCustomerPage}
          >
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/icon_user_gr.png'}
              alt=""
            />
            {card.customerAlias || card.customerName}
            <span>
              <span>
                {card.customerBirth
                  ? dayjs(card.customerBirth).format('YYYY년 MM월 DD일')
                  : null}
              </span>
            </span>
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/icon_arrow_gr.png'}
              alt=""
            />
          </button>
        )}
        <div className="card mycard">
          <div className="card-body">
            <div className="resv_header flex-wrap">
              <div className="resv_info align-items-start">
                <img
                  src={
                    process.env.PUBLIC_URL + '/assets/icons/icon_blue_chat.png'
                  }
                  alt=""
                />
                <div>
                  <div className="line1 important-14px">
                    {card.franchiseName ?? ''}
                    {card.type1 !== '' && (
                      <span>
                        {card.type1}
                        {card.type2 && card.type2 != '' && `(${card.type2})`}
                      </span>
                    )}
                  </div>
                  <div className="line2 important-14px">
                    {card.hearingAidInfoList &&
                    card.hearingAidInfoList.length !== 0
                      ? card.hearingAidInfoList.map((aid, idx) => {
                          let text = '';

                          // 구분자 추가
                          idx !== 0 && (text += ' / ');

                          // 방향 텍스트
                          aid.side && (text += aid.side);

                          // 보청기명 텍스트
                          aid.productDetailData?.productName &&
                            (text += `: ${aid.productDetailData.productName}`);

                          // 출력명 텍스트
                          aid.productDetailData?.hearingAidOutputName &&
                            aid.productDetailData?.hearingAidOutputName
                              .length !== 0 &&
                            (text += `(${aid.productDetailData.hearingAidOutputName})`);

                          // 배터리 텍스트
                          aid.productDetailData?.battery &&
                            (text += `-${aid.productDetailData?.battery}`);

                          return text;
                        })
                      : '-'}
                  </div>
                  <div className="resv_date important-14px">
                    {dayjs(card.consultationDate).isValid() &&
                      dayjs(card.consultationDate).format('YYYY.MM.DD hh:mm A')}
                  </div>
                </div>
              </div>
            </div>
            {/*<div className="resv_content">*/}
            {/*  <div className="resv_heading">{card.title ?? ''}</div>*/}
            {/*  <EditorView content={card.complain ?? ''} />*/}
            {/*  <EditorView content={card.action ?? ''} />*/}
            {/*  <EditorView content={card.record ?? ''} />*/}
            {/*  <EditorView content={card.plan ?? ''} />*/}
            {/*</div>*/}
            <div className="resv_content">
              <div className="resv_heading important-14px">
                {card.title ?? ''}
              </div>
              <table className="table inner_table mt-10px mb-5px important-14px">
                <colgroup>
                  <col style={{ width: '100px' }} />
                  <col />
                </colgroup>
                <tbody>
                  <tr>
                    <th>Complain</th>
                    <td className="p-4px">
                      <EditorView content={card.complain ?? ''} compact />
                    </td>
                  </tr>
                  <tr>
                    <th>Action</th>
                    <td className="p-4px">
                      <EditorView content={card.action ?? ''} compact />
                    </td>
                  </tr>
                  <tr>
                    <th>Record</th>
                    <td className="p-4px">
                      <EditorView content={card.record ?? ''} compact />
                    </td>
                  </tr>
                  <tr>
                    <th>Plan</th>
                    <td className="p-4px">
                      <EditorView content={card.plan ?? ''} compact />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="resv_footer">
              <div className="info important-13px">
                {card.managerName ?? ''}({card.franchiseName ?? ''})
                <span>
                  {dayjs(card.createdDate).isValid() &&
                    dayjs(card.createdDate).format('YYYY-MM-DD HH:mm:ss')}
                </span>
              </div>
              {!hideEditButton && (
                <div className="flex-center-end">
                  {/* <button
                    className="btn btn-light color-2 w-75p btn_xs ms-5px"
                    onClick={() => btnModify?.(card)}
                  >
                    수정
                  </button>
                  <button
                    className="btn btn-default btn_dd0 btn_xs ms-5px"
                    onClick={() => setToggleDelButton(!toggleDelButton)}
                  >
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/btn_dropdown.png'
                      }
                      alt=""
                    />
                  </button> */}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {toggleDelButton && (
        <button
          className="btn btn-danger btn_sm w-54px btn_float"
          onClick={() => btnDelete?.(card)}
        >
          삭제
        </button>
      )}
    </div>
  );
}
