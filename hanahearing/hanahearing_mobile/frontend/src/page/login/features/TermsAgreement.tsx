import { useMemo, useState } from 'react';
import LoginBtnPublish from '@/publishing/common/components/button/LoginBtnPublish';
import { useGetTerms } from '@/page/home/hooks/useGetTerms';

/** 약관 동의 바텀시트 — OTP 인증 후 홈 진입 시 표시 (내용은 공용 terms 테이블) */
function TermsAgreement({
  onComplete,
  isSubmitting = false,
}: {
  onComplete: (termsIds: number[]) => void;
  isSubmitting?: boolean;
}) {
  const { data: terms = [], isLoading, isError, error } = useGetTerms();
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [openId, setOpenId] = useState<number | null>(null);

  // 필수 약관이 모두 체크되어야 시작 가능
  const allMandatoryChecked = useMemo(
    () =>
      terms.length > 0 &&
      terms.every((item) => !item.isMandatory || checked[item.termsId]),
    [terms, checked],
  );

  const toggleChecked = (id: number) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleOpen = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleComplete = () => {
    const agreedIds = terms
      .filter((item) => checked[item.termsId])
      .map((item) => item.termsId);
    onComplete(agreedIds);
  };

  return (
    <div className="bottom_slide_wrap">
      <section className="bottom_slide h-100">
        <div className="flex_col_between">
          <div className="top">
            <div className="flex_col_center">
              <img
                alt="귀 이미지"
                src={`${import.meta.env.BASE_URL}assets/images/terms-img.png`}
                className="mb-26px"
              />
              <h5 className="f-24px fw-700 lh-140 t-center mb-15px">
                더 효과적인 &apos;들림&apos;을 위해
              </h5>
              <p className="t-grey lh-140 t-center mb-22px">
                맞춤형 보청기 관리와 정밀 케어를 위해
                <br />
                아래 정보 활용에 동의해 주세요.
              </p>
            </div>

            <div className="terms_atc_wrap mb-22px pt-2px pb-70px">
              {isLoading ? (
                <p className="f-13px lh-140 t-grey t-center m-auto">
                  약관을 불러오는 중입니다...
                </p>
              ) : null}

              {isError ? (
                <p className="input-error t-center m-auto" role="alert">
                  {error instanceof Error
                    ? error.message
                    : '약관을 불러오지 못했습니다.'}
                </p>
              ) : null}

              {!isLoading && !isError
                ? terms.map((item) => {
                    const isOpen = openId === item.termsId;
                    return (
                      <article
                        key={item.termsId}
                        className="accord_wrap terms"
                      >
                        <div className="accord_header ptb-15px pl-14px pr-16px">
                          <div className="flex_row_between_center">
                            <label className="flex_row_center g-11px">
                              <input
                                type="checkbox"
                                className="my_checkbox circle"
                                checked={!!checked[item.termsId]}
                                onChange={() => toggleChecked(item.termsId)}
                              />
                              <div className="flex_col g-6px">
                                <div className="flex_row_center g-6px">
                                  <b className="f-14px lh-140">{item.title}</b>
                                  {item.isMandatory ? (
                                    <span className="point f-11px lh-140 nowrap">
                                      필수
                                    </span>
                                  ) : (
                                    <span className="t-grey f-11px lh-140 nowrap">
                                      선택
                                    </span>
                                  )}
                                </div>
                              </div>
                            </label>
                            <button
                              type="button"
                              className={`accord_arrow${isOpen ? ' open' : ''}`}
                              onClick={() => toggleOpen(item.termsId)}
                              aria-expanded={isOpen}
                              aria-label={isOpen ? '내용 접기' : '내용 펼치기'}
                            />
                          </div>
                        </div>
                        {isOpen ? (
                          <div className="accord_main b-top pd-12px">
                            <div
                              className="terms_html_content"
                              dangerouslySetInnerHTML={{
                                __html: item.content ?? '',
                              }}
                            />
                          </div>
                        ) : null}
                      </article>
                    );
                  })
                : null}
              <p className="f-11px lh-140 t-grey2 t-center m-auto">
                본인은 위 내용을 충분히 이해하고 개인정보 수집 및 활용에
                동의합니다.
              </p>
            </div>
          </div>
          <div className="plr-16px pb-24px w-100 bottom_fixed">
            <LoginBtnPublish
              btnText={isSubmitting ? '처리 중...' : '시작하기'}
              className="color1"
              disabled={!allMandatoryChecked || isSubmitting}
              onClick={handleComplete}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default TermsAgreement;
