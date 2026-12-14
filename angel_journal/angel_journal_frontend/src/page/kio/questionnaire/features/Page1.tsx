import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { PostMedicalSurveyApiForm } from '../../../../interface/medical-survey';
import useHealthCheck from '../../hooks/useFunction';
import { GetAdminMedicalSurveyForm } from '../../../../interface/admin-medical-survey';

const Page1 = ({
  handleBefore,
  handleNext,
  name,
  getAdminMedicalSurvey,
}: {
  handleBefore: () => void;
  handleNext: (data: PostMedicalSurveyApiForm) => void;
  name: string;
  getAdminMedicalSurvey: GetAdminMedicalSurveyForm;
}) => {
  const { handleHome } = useHealthCheck();
  const { watch, setValue, getValues } =
    useFormContext<PostMedicalSurveyApiForm>();

  const q1 = watch('no1Answer');
  const q2 = watch('no2Answer');
  const q3 = watch('no3Answer');

  return (
    <>
      <section className='right_contents_wrap2 mt-0px'>
        <div className='form_title'>
          진료를 받기 전에 아픈 증상을 작성해주세요.
        </div>
        <button className='home_btn' onClick={handleHome}></button>
        <article className='form_name_wrap'>
          <span>
            <b>{name ?? ''}</b>의 문진표
          </span>
        </article>
        <div className='health_form_wrap'>
          <div className='health_quest_group'>
            <h5>1. 어디가 아픈가요?</h5>
            <div className='health_check_wrap'>
              <label
                className={`check_btn_group ${q1 === '머리' ? 'active' : ''}`}
              >
                <button
                  className='num_btn'
                  onClick={() => setValue('no1Answer', '머리')}
                >
                  1
                </button>
                <span>머리</span>
              </label>
              <label
                className={`check_btn_group ${q1 === '배' ? 'active' : ''}`}
              >
                <button
                  className='num_btn'
                  onClick={() => setValue('no1Answer', '배')}
                >
                  2
                </button>
                <span>배</span>
              </label>
              <label
                className={`check_btn_group ${q1 === '감기' ? 'active' : ''}`}
              >
                <button
                  className='num_btn'
                  onClick={() => setValue('no1Answer', '감기')}
                >
                  3
                </button>
                <span>감기</span>
              </label>
              <label
                className={`check_btn_group ${q1 === '상처' ? 'active' : ''}`}
              >
                <button
                  className='num_btn'
                  onClick={() => setValue('no1Answer', '상처')}
                >
                  4
                </button>
                <span>상처</span>
              </label>
              <label
                className={`check_btn_group ${q1 === '기타' ? 'active' : ''} flex1`}
              >
                <button
                  className='num_btn'
                  onClick={() => setValue('no1Answer', '기타')}
                >
                  5
                </button>
                <span>기타</span>
                <input
                  type='text'
                  className='my_input healthcheck_input important-bg-white-color'
                  value={watch('q1Detail1')}
                  onFocus={() => setValue('no1Answer', '기타')} // ✅ 포커스 시 자동 선택
                  onChange={(e) => {
                    if (q1 !== '기타') {
                      setValue('no1Answer', '기타');
                    }
                    setValue('q1Detail1', e.target.value);
                  }}
                />
              </label>
            </div>
          </div>
          <div className='health_quest_group'>
            <h5>2. 언제부터 아팠나요?</h5>
            <div className='health_check_wrap'>
              <label
                className={`check_btn_group ${q2 === '오늘' ? 'active' : ''}`}
              >
                <button
                  className='num_btn'
                  onClick={() => setValue('no2Answer', '오늘')}
                >
                  1
                </button>
                <span>오늘</span>
              </label>
              <label
                className={`check_btn_group ${q2 === '어제' ? 'active' : ''}`}
              >
                <button
                  className='num_btn'
                  onClick={() => setValue('no2Answer', '어제')}
                >
                  2
                </button>
                <span>어제</span>
              </label>
              <label
                className={`check_btn_group ${q2 === '며칠 전부터 계속' ? 'active' : ''}`}
              >
                <button
                  className='num_btn'
                  onClick={() => setValue('no2Answer', '며칠 전부터 계속')}
                >
                  3
                </button>
                <span>며칠 전부터 계속</span>
              </label>
              <label
                className={`check_btn_group ${q2 === '모름' ? 'active' : ''}`}
              >
                <button
                  className='num_btn'
                  onClick={() => setValue('no2Answer', '모름')}
                >
                  4
                </button>
                <span>모름</span>
              </label>
            </div>
          </div>
          <div className='health_quest_group'>
            <h5>
              3. 얼마나 아픈가요?
              <span>(얼마나 아픈지 숫자를 선택해주세요.)</span>
            </h5>
            <div className='health_gauge_wrap'>
              <div className='emoji_wrap'>
                <article className='emoji'>
                  <img
                    alt='emoji'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_pain1.svg`}
                    className='emoji_icon'
                  />
                </article>
                <article className='emoji'>
                  <img
                    alt='emoji'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_pain2.svg`}
                    className='emoji_icon'
                  />
                </article>
                <article className='emoji'>
                  <img
                    alt='emoji'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_pain3.svg`}
                    className='emoji_icon'
                  />
                </article>
                <article className='emoji'>
                  <img
                    alt='emoji'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_pain4.svg`}
                    className='emoji_icon'
                  />
                </article>
                <article className='emoji'>
                  <img
                    alt='emoji'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_pain5.svg`}
                    className='emoji_icon'
                  />
                </article>
                <article className='emoji'>
                  <img
                    alt='emoji'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_pain6.svg`}
                    className='emoji_icon'
                  />
                </article>
              </div>
              <div className='dashed_wrap'>
                <div className='dashed_border1'></div>
                <div className='dashed_border2'></div>
                <div className='dashed_border3'></div>
                <div className='dashed_border4'></div>
              </div>
              <div className='gauge_btns_wrap'>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <button
                    key={num}
                    type='button'
                    className={`pain_gauge ${num === Number(q3) ? 'active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setValue('no3Answer', String(num));
                    }}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <div className='gauge_guide_text_wrap'>
                <span className='gauge_text1'>통증없음</span>
                <span className='gauge_text2'>
                  약간의 통증이 있으나
                  <br />
                  참을 수 있음
                </span>
                <span className='gauge_text3'>
                  아파서 수업하기
                  <br />
                  힘들 정도
                </span>
                <span className='gauge_text4'>
                  너무 아파 약을
                  <br />
                  먹어야 할 정도
                </span>
                <span className='gauge_text5'>
                  너무 아파 병원에
                  <br />
                  가야 할 정도
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className='flex_row_between health_bottom_btns_wrap'>
          <TotalBtn
            btnText='이전'
            className='line health_check'
            onClick={handleBefore}
          />
          <TotalBtn
            btnText={
              getAdminMedicalSurvey?.no4UseYn === 'N' &&
              getAdminMedicalSurvey?.no5UseYn === 'N' &&
              getAdminMedicalSurvey?.no6UseYn === 'N'
                ? '작성 완료'
                : '다음'
            }
            className='color1 health_check'
            onClick={() => handleNext(getValues())}
          />
        </div>
      </section>
    </>
  );
};

export default Page1;
