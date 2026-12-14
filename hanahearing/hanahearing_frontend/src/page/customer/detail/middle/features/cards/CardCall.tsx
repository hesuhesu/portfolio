import dayjs from 'dayjs';
import { useEffect, useMemo, useState } from 'react';
import { useModal } from '../../../../../../common/hooks/useModal';
import TextareaModal from '../../../../mod/TextareaModal';

interface CallCardItem {
  callHistoryId?: number;
  callStatus?: string;
  callTime?: string;
  createdAt?: string;
  memo?: string;
  number?: string;
  receivedNumber?: string;
  customerId?: number;
  customerName?: string;
  customerBirth?: string;
  children?: CallCardItem[];
}

interface Props {
  data: CallCardItem;
  mode: string;
  showCustomerButton?: boolean;
}

type FoncardTone = 'red' | 'lightblue' | 'blue';

function getFoncardTone(callStatus?: string): FoncardTone {
  if (['RECEIVE_MISS', 'SEND_MISS'].includes(callStatus ?? '')) {
    return 'red';
  }
  if (['RECEIVE_END', 'SEND_END'].includes(callStatus ?? '')) {
    return 'lightblue';
  }
  return 'blue';
}

function getCallIconSuffix(callStatus?: string): number {
  const tone = getFoncardTone(callStatus);
  if (tone === 'red') {
    return 2;
  }
  if (tone === 'lightblue') {
    return 3;
  }
  return 1;
}

function getCallStatusLabel(call: CallCardItem): string {
  if (['RECEIVE_MISS', 'SEND_MISS'].includes(call?.callStatus ?? '')) {
    return '부재중';
  }
  if (['RECEIVE_END', 'SEND_END'].includes(call?.callStatus ?? '')) {
    return call?.callTime ?? '';
  }
  if (call?.callStatus?.startsWith('SEND_')) {
    return '전화 거는 중';
  }
  return '전화 오는 중';
}

// 당일·동일번호 그룹 내 통화 건 1/N 탐색
export default function CardCall({
  data,
  mode,
  showCustomerButton = false,
}: Props) {
  const { handleModal } = useModal();
  const calls = useMemo(() => [data, ...(data?.children ?? [])], [data]);
  const [index, setIndex] = useState(0);
  const total = calls.length;
  const activeCall = calls[index] ?? data;
  const tone = getFoncardTone(activeCall?.callStatus);
  const canGoPrev = index > 0;
  const canGoNext = index < total - 1;

  useEffect(() => {
    setIndex(0);
  }, [data?.callHistoryId]);

  const handleModifyMemo = () => {
    handleModal({
      isOpen: true,
      title: '메모 수정',
      className: 'my_modal modal_alarm',
      contents: <TextareaModal data={activeCall} mode={mode} />,
      type: '',
    });
  };

  const btnGoToCustomerPage = () => {
    if (activeCall?.customerId) {
      const url = `${process.env.PUBLIC_URL}/customer/management/${activeCall.customerId}?call=${activeCall.callHistoryId ?? ''}`;
      window.open(url, '_blank');
    }
  };

  const isUnregistered =
    !activeCall?.customerId || activeCall?.customerName === '미등록';
  const iconBase = process.env.PUBLIC_URL ?? '';

  return (
    <div
      className={`card foncard ${tone} mt-20px pointer`}
      onClick={handleModifyMemo}
      style={{ border: 'none', minWidth: '100%' }}
    >
      {showCustomerButton && !isUnregistered && (
        <button
          className="btn btn-rounded btn-dark w-190px btn_xs btn_floating_top lg f-12"
          onClick={(e) => {
            e.stopPropagation();
            btnGoToCustomerPage();
          }}
        >
          <img src={`${iconBase}/assets/icons/icon_user_gr.png`} alt="" />
          {activeCall?.customerName}
          <span>
            <span>
              {activeCall?.customerBirth
                ? dayjs(activeCall.customerBirth).format('YYYY년 MM월 DD일')
                : null}
            </span>
          </span>
          <img src={`${iconBase}/assets/icons/icon_arrow_gr.png`} alt="" />
        </button>
      )}
      <div className="foncard_top">
        <div className="foninfo">
          <img
            src={`${iconBase}/assets/icons/icon_call${getCallIconSuffix(activeCall?.callStatus)}.png`}
            alt=""
          />
          <div className="important-14px">
            {isUnregistered && (
              <span style={{ color: '#999', marginRight: '8px' }}>
                미등록번호
              </span>
            )}
            {activeCall?.number}
            <span className="important-14px">
              {getCallStatusLabel(activeCall)}
            </span>
          </div>
        </div>
        {total > 1 && (
          <div
            role="group"
            aria-label="통화 건 선택"
            className="btn btn-light btn_fon"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 'auto',
              minWidth: '79px',
              height: '26px',
              padding: 0,
              borderRadius: '13px',
              backgroundColor: '#fff',
              fontSize: '12px',
              lineHeight: '17px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              role="button"
              tabIndex={canGoPrev ? 0 : -1}
              aria-label="이전 통화"
              aria-disabled={!canGoPrev}
              onClick={() => {
                if (canGoPrev) {
                  setIndex((prev) => prev - 1);
                }
              }}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && canGoPrev) {
                  e.preventDefault();
                  setIndex((prev) => prev - 1);
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: '32px',
                minHeight: '44px',
                margin: '-9px 0',
                padding: '0 6px 0 8px',
                cursor: canGoPrev ? 'pointer' : 'default',
              }}
            >
              <img
                src={`${iconBase}/assets/icons/pg_prev${canGoPrev ? '' : '_disabled'}.png`}
                alt=""
                style={{ marginLeft: 0, pointerEvents: 'none' }}
              />
            </div>
            <span
              style={{
                color: '#000',
                minWidth: '28px',
                textAlign: 'center',
                userSelect: 'none',
              }}
            >
              {index + 1}/{total}
            </span>
            <div
              role="button"
              tabIndex={canGoNext ? 0 : -1}
              aria-label="다음 통화"
              aria-disabled={!canGoNext}
              onClick={() => {
                if (canGoNext) {
                  setIndex((prev) => prev + 1);
                }
              }}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && canGoNext) {
                  e.preventDefault();
                  setIndex((prev) => prev + 1);
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: '32px',
                minHeight: '44px',
                margin: '-9px 0',
                padding: '0 8px 0 6px',
                cursor: canGoNext ? 'pointer' : 'default',
              }}
            >
              <img
                src={`${iconBase}/assets/icons/pg_next${canGoNext ? '' : '_disabled'}.png`}
                alt=""
                style={{ marginLeft: 0, pointerEvents: 'none' }}
              />
            </div>
          </div>
        )}
      </div>
      <div className="foncard_desc important-14px">
        {activeCall?.memo ? activeCall.memo : '-'}
      </div>
      <div className="foncard_footer important-14px">
        {dayjs(activeCall?.createdAt).format('YYYY.MM.DD HH:mm')}
        <span>{activeCall?.receivedNumber}</span>
      </div>
    </div>
  );
}
