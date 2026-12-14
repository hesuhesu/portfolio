import { useEffect, useRef, useState } from 'react';

export interface CenterAccountItem {
  code: string;
  centerName: string;
  customerName: string;
}

const PUBLISH_DEFAULT_ACCOUNTS: CenterAccountItem[] = [
  {
    code: '4HQTG4BMR',
    centerName: '강남센터',
    customerName: '홍길동',
  },
];

const CenterInfoBtnPublish = ({
  accounts,
  activeCode,
  onSelectAccount,
  onAddOtp,
  onLogout,
}: {
  accounts?: CenterAccountItem[];
  activeCode?: string | null;
  onSelectAccount?: (code: string) => void;
  onAddOtp?: () => void;
  onLogout?: () => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const displayAccounts = accounts ?? PUBLISH_DEFAULT_ACCOUNTS;
  const resolvedActiveCode = activeCode ?? displayAccounts[0]?.code ?? null;
  const activeAccount =
    displayAccounts.find((item) => item.code === resolvedActiveCode) ??
    displayAccounts[0];

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleClickOutside);
    return () =>
      document.removeEventListener('pointerdown', handleClickOutside);
  }, [isOpen]);

  return (
    <div className="center_btn_wrap" ref={wrapRef}>
      <button
        type="button"
        className={`center_btn${isOpen ? ' active' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="center_name">{activeAccount?.centerName ?? '센터'}</span>
      </button>

      {isOpen && (
        <div className="mycenter_popup">
          <p>내 센터</p>
          {displayAccounts.map((account) => {
            const isActive = account.code === resolvedActiveCode;
            return (
              <article
                key={account.code}
                className={`shadow_wrap mb-12px${isActive ? ' center' : ''}`}
                role={onSelectAccount ? 'button' : undefined}
                tabIndex={onSelectAccount && !isActive ? 0 : undefined}
                onClick={() => {
                  if (!onSelectAccount || isActive) return;
                  onSelectAccount(account.code);
                  setIsOpen(false);
                }}
                onKeyDown={(e) => {
                  if (!onSelectAccount || isActive) return;
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectAccount(account.code);
                    setIsOpen(false);
                  }
                }}
              >
                <div className="flex_row g-9px">
                  <span className="center_icon" aria-hidden="true" />
                  <div className="flex_col g-6px">
                    <b className="f-18px lh-140">{account.centerName}</b>
                    <p className="f-14px lh-140 t-grey">{account.customerName}</p>
                  </div>
                </div>
              </article>
            );
          })}
          <button
            type="button"
            className="add_otp mb-12px ml-12px"
            onClick={() => {
              onAddOtp?.();
              setIsOpen(false);
            }}
          >
            OTP로 추가
          </button>
          <button type="button" className="logout ml-12px" onClick={onLogout}>
            기기초기화
          </button>
        </div>
      )}
    </div>
  );
};

export default CenterInfoBtnPublish;
