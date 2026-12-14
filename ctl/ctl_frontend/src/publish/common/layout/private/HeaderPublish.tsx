import { useEffect, useRef, useState } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';

const HeaderPublish = () => {
  const [isAlarmOpen, setIsAlarmOpen] = useState(false);
  const alarmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (alarmRef.current && !alarmRef.current.contains(e.target as Node)) {
        setIsAlarmOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <header className='header'>
        <div className='header_contents_wrap web'>
          <article className='left flex_row_center'>
            <div className='local_nav'>
              <span className='menu1'>menu1</span>
              <span className='menu2'>menu2</span>
            </div>
          </article>
          <article className='right flex_row_center g-16px'>
            <div className='h_alarm_wrap' ref={alarmRef}>
              <button
                className='header_alarm'
                aria-label='알림'
                onClick={() => setIsAlarmOpen((prev) => !prev)}
              >
                <div className='alarm_count'>21</div>
              </button>

              {isAlarmOpen && (
                <div className='popup_wrap'>
                  <div className='popup_header'>
                    <h3>
                      알림<div className='alarm_badge'>21</div>
                    </h3>
                    <button
                      className='modal_closed'
                      aria-label='닫기'
                      onClick={() => setIsAlarmOpen(false)}
                    >
                      <img
                        alt='closed icon'
                        src={`${import.meta.env.VITE_BASE_URL}/assets/icons/modal_closed.svg`}
                        className='closed button'
                      />
                    </button>
                  </div>
                  <div className='popup_main scroll'>
                    {/* VERIFY_ALARM — 검증 알림 */}
                    <article className='alarm_item'>
                      <div className='flex_row_between_center'>
                        <div className='flex_row_center g-8px'>
                          <span className='status blue2'>검증 알림</span>
                        </div>
                        <button
                          className='trash_icon'
                          aria-label='삭제'
                          title='삭제'
                        />
                      </div>
                      <div className='grey_line flex_col g-8px pd-10px mtb-10px'>
                        <p className='f-13px lh-140 t-000'>
                          Invoice No.와 B/L No.가 일치하지 않습니다. 확인
                          후 재업로드해 주세요.
                        </p>
                        <div className='grid_2_wrap g-5px'>
                          <div className='flex_col g-8px'>
                            <p className='f-500 f-12px t-grey lh-120'>
                              B/L No.
                            </p>
                            <span className='f-12px lh-120'>
                              KRPUS2504-0031
                            </span>
                          </div>
                          <div className='flex_col g-8px'>
                            <p className='f-500 f-12px t-grey lh-120'>
                              INV No.
                            </p>
                            <span className='f-12px lh-120'>3510831218</span>
                          </div>
                          <div className='flex_col g-8px col_span_2'>
                            <p className='f-500 f-12px t-grey lh-120'>
                              기록일자
                            </p>
                            <span className='f-12px lh-120'>2026.07.03</span>
                          </div>
                        </div>
                      </div>
                      <div className='flex_row_between_center'>
                        <button className='detail_btn'>확인하기</button>
                        <TotalBtn
                          btnText='읽음처리'
                          className='grey1 check'
                        />
                      </div>
                    </article>

                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={`alarm-mock-${i}`}>
                        <article className='alarm_item'>
                          <div className='flex_row_between_center'>
                            <div className='flex_row_center g-8px'>
                              <span className='status red2'>긴급</span>
                              <span className='status grey dot'>대기</span>
                            </div>
                            <button
                              className='trash_icon'
                              aria-label='삭제'
                              title='삭제'
                            />
                          </div>
                          <div className='grey_line grid_2_wrap g-5px pd-10px mtb-10px'>
                            <div className='flex_col g-8px'>
                              <p className='f-500 f-12px t-grey lh-120'>
                                B/L No.
                              </p>
                              <span className='f-12px lh-120'>
                                KRPUS2504-0031
                              </span>
                            </div>
                            <div className='flex_col g-8px'>
                              <p className='f-500 f-12px t-grey lh-120'>
                                INV No.
                              </p>
                              <span className='f-12px lh-120'>3510831218</span>
                            </div>
                            <div className='flex_col g-8px'>
                              <p className='f-500 f-12px t-grey lh-120'>
                                수입자/ 요청자
                              </p>
                              <span className='f-12px lh-120'>
                                박지훈/ 관리자
                              </span>
                            </div>
                            <div className='flex_col g-8px'>
                              <p className='f-500 f-12px t-grey lh-120'>
                                승인자
                              </p>
                              <span className='f-12px lh-120'>
                                김지원(본부·고객운영팀)
                              </span>
                            </div>
                            <div className='flex_col g-8px'>
                              <p className='f-500 f-12px t-grey lh-120'>
                                요청일자
                              </p>
                              <span className='f-12px lh-120'>2026.07.03</span>
                            </div>
                            <div className='flex_col g-8px'>
                              <p className='f-500 f-12px t-grey lh-120'>
                                기록일자
                              </p>
                              <span className='f-12px lh-120'>2026.07.03</span>
                            </div>
                          </div>
                          <div className='flex_row_between_center'>
                            <button className='detail_btn'>확인하기</button>
                            <TotalBtn
                              btnText='읽음'
                              className='lightgrey op100'
                              disabled
                            />
                          </div>
                        </article>

                        <article className='alarm_item'>
                          <div className='flex_row_between_center'>
                            <div className='flex_row_center g-8px'>
                              <span className='f-500 f-14px t-000'>-</span>
                              <span className='status green dot'>
                                승인 완료
                              </span>
                            </div>
                            <button
                              className='trash_icon'
                              aria-label='삭제'
                              title='삭제'
                            />
                          </div>
                          <div className='grey_line grid_2_wrap g-5px pd-10px mtb-10px'>
                            <div className='flex_col g-8px'>
                              <p className='f-500 f-12px t-grey lh-120'>
                                B/L No.
                              </p>
                              <span className='f-12px lh-120'>
                                KRPUS2504-0031
                              </span>
                            </div>
                            <div className='flex_col g-8px'>
                              <p className='f-500 f-12px t-grey lh-120'>
                                INV No.
                              </p>
                              <span className='f-12px lh-120'>3510831218</span>
                            </div>
                            <div className='flex_col g-8px'>
                              <p className='f-500 f-12px t-grey lh-120'>
                                수입자/ 요청자
                              </p>
                              <span className='f-12px lh-120'>
                                박지훈/ 관리자
                              </span>
                            </div>
                            <div className='flex_col g-8px'>
                              <p className='f-500 f-12px t-grey lh-120'>
                                승인자
                              </p>
                              <span className='f-12px lh-120'>
                                김지원(본부·고객운영팀)
                              </span>
                            </div>
                            <div className='flex_col g-8px'>
                              <p className='f-500 f-12px t-grey lh-120'>
                                요청일자
                              </p>
                              <span className='f-12px lh-120'>2026.07.03</span>
                            </div>
                            <div className='flex_col g-8px'>
                              <p className='f-500 f-12px t-grey lh-120'>
                                기록일자
                              </p>
                              <span className='f-12px lh-120'>2026.07.03</span>
                            </div>
                          </div>
                          <div className='flex_row_between_center'>
                            <button className='detail_btn'>확인하기</button>
                            <TotalBtn
                              btnText='읽음처리'
                              className='grey1 check'
                            />
                          </div>
                        </article>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>
        </div>
      </header>
    </>
  );
};

export default HeaderPublish;
