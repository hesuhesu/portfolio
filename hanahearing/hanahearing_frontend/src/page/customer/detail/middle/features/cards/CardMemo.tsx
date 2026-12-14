import dayjs from 'dayjs';
import { useState } from 'react';
import usePostCustomerMiddleMemoCheck from '../../hooks/usePostCustomerMiddleMemoCheck';
import usePostCustomerMiddleMemoUncheck from '../../hooks/usePostCustomerMiddleMemoUncheck';

interface Props {
  card: any;
  btnModify?: (card: any) => void;
  btnDelete?: (card: any) => void;
}

/** 고객 상세 중앙 메모 카드 — 확인·확인취소·수정·삭제 */
export default function CardMemo({ card, btnModify, btnDelete }: Props) {
  const [toggleDelButton, setToggleDelButton] = useState(false);
  const { mutate: memoCheckMutate, isPending: memoCheckPending } =
    usePostCustomerMiddleMemoCheck();
  const { mutate: memoUncheckMutate, isPending: memoUncheckPending } =
    usePostCustomerMiddleMemoUncheck();
  const memoActionPending = memoCheckPending || memoUncheckPending;
  const memoIconSrc =
    process.env.PUBLIC_URL + '/assets/icons/ico_memo_active.png';
  const memoBackgroundSrc =
    process.env.PUBLIC_URL + '/assets/icons/rectangle_17.png';

  const memoDateTime = dayjs(card?.dateTime).isValid()
    ? dayjs(card.dateTime).format('YYYY-MM-DD HH:mm:ss')
    : '-';
  const updatedAt = dayjs(card?.updatedAt).isValid()
    ? dayjs(card.updatedAt).format('YYYY-MM-DD HH:mm:ss')
    : '-';

  return (
    <div
      className="card mycard mt-20px"
      style={{ background: '#FFF2EC', borderColor: '#FFF2EC' }}
    >
      <div className="card-body">
        <div className="card mycard">
          <div className="card-body">
            <div className="resv_header">
              <div className="resv_info">
                <div
                  style={{
                    width: '45px',
                    height: '45px',
                    backgroundImage: `url(${memoBackgroundSrc})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '2px',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={memoIconSrc}
                    alt=""
                    style={{ width: '14px', height: '14px' }}
                  />
                  <span
                    style={{
                      fontSize: '8px',
                      lineHeight: '1',
                      color: '#ffffff',
                      fontWeight: 600,
                    }}
                  >
                    메모
                  </span>
                </div>
                <div>
                  <div className="line1 important-14px">
                    {card?.franchiseName ?? '-'}
                    <span>메모</span>
                  </div>
                </div>
              </div>
              <div className="resv_date important-14px">
                <span>일자</span>
                {memoDateTime}
              </div>
            </div>
            <div className="resv_content">
              <div className="important-14px apply_white_space mt-10px mb-5px">
                {card?.memo ?? '-'}
              </div>
            </div>
            <div className="resv_footer">
              <div className="info important-14px">
                {card?.managerName ?? card?.userName ?? '-'}(
                {card?.franchiseName ?? '-'})
                <span title="수정일자">{updatedAt}</span>
              </div>
              <div className="flex-center-end">
                {card?.isCheck !== true && (
                  <button
                    type="button"
                    className="btn btn-primary w-75p btn_xs"
                    disabled={memoActionPending || card?.memoId == null}
                    onClick={() => {
                      if (card?.memoId == null) return;
                      memoCheckMutate(Number(card.memoId));
                    }}
                  >
                    확인
                  </button>
                )}
                {card?.isCheck === true && (
                  <button
                    type="button"
                    className="btn btn-dark w-75p btn_xs"
                    disabled={memoActionPending || card?.memoId == null}
                    onClick={() => {
                      if (card?.memoId == null) return;
                      memoUncheckMutate(Number(card.memoId));
                    }}
                  >
                    확인취소
                  </button>
                )}
                <button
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
                      process.env.PUBLIC_URL + '/assets/icons/btn_dropdown.png'
                    }
                    alt=""
                  />
                </button>
              </div>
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
