import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { PostMedicalSurveyApiForm } from '../../../../interface/medical-survey';
import useHealthCheck from '../../hooks/useFunction';
import { GetAdminMedicalSurveyForm } from '../../../../interface/admin-medical-survey';

const Page2 = ({
  onSubmit,
  handleBefore,
  name,
  getAdminMedicalSurvey,
}: {
  onSubmit: (data: PostMedicalSurveyApiForm) => void;
  handleBefore: () => void;
  name: string;
  getAdminMedicalSurvey: GetAdminMedicalSurveyForm;
}) => {
  const { handleHome } = useHealthCheck();
  const { watch, setValue, handleSubmit } =
    useFormContext<PostMedicalSurveyApiForm>();

  // 객관식
  const q4 = watch('no4Answer');
  const q5 = watch('no5Answer');
  const q6 = watch('no6Answer');
  // 주관식
  const q4MedicineName = watch('no4MedicineName');
  const q4MealTime = watch('no4MealTime');
  const q5MedicineName = watch('no5MedicineName');
  const q5FoodName = watch('no5FoodName');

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
          {/** 4번 질문 */}

          {getAdminMedicalSurvey?.no4UseYn === 'Y' && (
            <div className='health_quest_group'>
              <h5>4. 약은 먹었나요?</h5>
              <div className='health_check_wrap'>
                <label
                  className={`check_btn_group ${q4 === '아니요' ? 'active' : ''}`}
                >
                  <button
                    className='num_btn'
                    onClick={() => {
                      setValue('no4Answer', '아니요');
                      setValue('no4MedicineName', '');
                      setValue('no4MealTime', '');
                    }}
                  >
                    1
                  </button>
                  <span>아니오</span>
                </label>
                <label
                  className={`check_btn_group ${q4 === '예' ? 'active' : ''}`}
                >
                  <button
                    className='num_btn'
                    onClick={() => setValue('no4Answer', '예')}
                  >
                    2
                  </button>
                  <span>예</span>
                </label>
                <div className='health_input_wrap flex_row_center'>
                  <span>약이름</span>
                  <input
                    type='text'
                    className='my_input healthcheck_input mr-30px'
                    value={q4MedicineName}
                    onChange={(e) =>
                      setValue('no4MedicineName', e.target.value)
                    }
                    disabled={q4 !== '예'}
                  />
                  <span>먹은 시간</span>
                  <input
                    type='text'
                    className='my_input healthcheck_input'
                    value={q4MealTime}
                    onChange={(e) => setValue('no4MealTime', e.target.value)}
                    disabled={q4 !== '예'}
                  />
                </div>
              </div>
            </div>
          )}

          {/** 5번 질문 */}
          {getAdminMedicalSurvey?.no5UseYn === 'Y' && (
            <div className='health_quest_group'>
              <h5>
                {getAdminMedicalSurvey?.no4UseYn === 'N' ? '4' : '5'}. 약이나
                음식에 알레르기가 있나요?
              </h5>
              <div className='health_check_wrap'>
                <label
                  className={`check_btn_group ${q5 === '없다.' ? 'active' : ''}`}
                >
                  <button
                    className='num_btn'
                    onClick={() => {
                      setValue('no5Answer', '없다.');
                      setValue('no5MedicineName', '');
                      setValue('no5FoodName', '');
                    }}
                  >
                    1
                  </button>
                  <span>없다.</span>
                </label>
                <label
                  className={`check_btn_group ${q5 === '있다.' ? 'active' : ''}`}
                >
                  <button
                    className='num_btn'
                    onClick={() => setValue('no5Answer', '있다.')}
                  >
                    2
                  </button>
                  <span>있다.</span>
                </label>
              </div>
              <div className='health_input_wrap flex_row_center health_input_wrap2'>
                <span>약이름</span>
                <input
                  type='text'
                  className='my_input healthcheck_input mr-30px'
                  value={q5MedicineName}
                  onChange={(e) => setValue('no5MedicineName', e.target.value)}
                  disabled={q5 !== '있다.'}
                />
                <span>음식 이름</span>
                <input
                  type='text'
                  className='my_input healthcheck_input'
                  value={q5FoodName}
                  onChange={(e) => setValue('no5FoodName', e.target.value)}
                  disabled={q5 !== '있다.'}
                />
              </div>
            </div>
          )}

          {/** 6번 질문 */}
          {getAdminMedicalSurvey?.no6UseYn === 'Y' && (
            <div className='health_quest_group'>
              <h5>
                {getAdminMedicalSurvey?.no4UseYn === 'N' &&
                getAdminMedicalSurvey?.no5UseYn === 'N'
                  ? '4'
                  : getAdminMedicalSurvey?.no4UseYn === 'N' ||
                      getAdminMedicalSurvey?.no5UseYn === 'N'
                    ? '5'
                    : '6'}
                {'. '}
                보건선생님께 바라는 점이 있으면 적어주세요.
              </h5>
              <div className='health_textarea_wrap'>
                <textarea
                  className='my_textarea healthcheck_input healthcheck_textarea'
                  value={q6 ?? ''}
                  onChange={(e) => setValue('no6Answer', e.target.value)}
                />
              </div>
            </div>
          )}
        </div>
        <div className='flex_row_between health_bottom_btns_wrap'>
          <TotalBtn
            btnText='이전'
            className='line health_check'
            onClick={handleBefore}
          />
          <TotalBtn
            btnText='작성 완료'
            className='color1 health_check'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </section>
    </>
  );
};

export default Page2;
