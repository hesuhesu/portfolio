import { useGetMedicalSurveyMedicalSurveyOid } from '../../../../hooks/medical-survey/useGetMedicalSurveyMedicalSurveyOid';
import { GetMedicalSurveyWaitingForm } from '../../../../interface/medical-survey';
import { GetAdminMedicalSurveyForm } from '../../../../interface/admin-medical-survey';

const QuestionnairePopup = ({
  getAdminMedicalSurveyForm,
  basicData,
  id,
  onClose,
}: {
  getAdminMedicalSurveyForm: GetAdminMedicalSurveyForm;
  basicData: GetMedicalSurveyWaitingForm;
  id: number | null;
  onClose: () => void;
}) => {
  const { data: getMedicalSurveyMedicalSurveyOid } =
    useGetMedicalSurveyMedicalSurveyOid(id);

  const data4 = [
    { order: '아니요', content: '아니요' },
    { order: '예', content: '예' },
  ];

  const data5 = [
    { order: '없다.', content: '없다.' },
    { order: '있다.', content: '있다.' },
  ];

  return (
    <>
      <div
        className='popup_wrap ver1'
        style={{
          position: 'fixed',
          left: '25%',
          top: '10%',
          cursor: 'default',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <header className='popup_header'>
          <h3>문진표 상세보기</h3>
          <button className='popup_closed' onClick={onClose}>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon.svg`}
              className=''
            />
          </button>
        </header>
        <main className='popup_body'>
          <div className='wrap_bg_card qn'>
            <div className='flex_row'>
              <span>
                학년/반
                <span className='point'>
                  {basicData?.patient?.patientType === 'S'
                    ? basicData?.patient?.grade +
                      '-' +
                      basicData?.patient?.classNumber
                    : '-'}
                </span>
              </span>
              <span>
                번호
                <span className='point'>
                  {basicData?.patient?.patientNumber}번
                </span>
              </span>
              <span className='flex_row_center'>
                이름
                <span className='point flex_row_center'>
                  {/** mark1, 2, 3 */}
                  {basicData?.patient?.specialYn === 'Y' &&
                    basicData?.patient?.tocareYn === 'N' && (
                      <span className='mark1' />
                    )}
                  {basicData?.patient?.specialYn === 'N' &&
                    basicData?.patient?.tocareYn === 'Y' && (
                      <span className='mark2' />
                    )}
                  {basicData?.patient?.specialYn === 'Y' &&
                    basicData?.patient?.tocareYn === 'Y' && (
                      <span className='mark3' />
                    )}
                  {basicData?.patient?.name}
                </span>
              </span>
              <span>
                성별
                <span className='point'>
                  {basicData?.patient?.gender === 'M' ? '남성' : '여성'}
                </span>
              </span>
            </div>
          </div>
          {getAdminMedicalSurveyForm?.no1UseYn === 'Y' && (
            <div className='input_group'>
              <span>1. 어디가 아픈가요?</span>
              <div className='answer_wrap'>
                <p>
                  {getMedicalSurveyMedicalSurveyOid?.no1Answer || '답변 없음'}
                </p>
              </div>
            </div>
          )}
          {getAdminMedicalSurveyForm?.no2UseYn === 'Y' && (
            <div className='input_group'>
              <span>2. 언제부터 아팠나요?</span>
              <div className='answer_wrap'>
                <p>
                  {getMedicalSurveyMedicalSurveyOid?.no2Answer || '답변 없음'}
                </p>
              </div>
            </div>
          )}

          {getAdminMedicalSurveyForm?.no3UseYn === 'Y' && (
            <div className='input_group'>
              <div className='flex_row_between mb-15px'>
                <span className='title'>3. 얼마나 아픈가요?</span>
                <span>
                  통증척도{' '}
                  <span className='point'>
                    {getMedicalSurveyMedicalSurveyOid?.no3Answer === 0 ||
                    getMedicalSurveyMedicalSurveyOid?.no3Answer
                      ? getMedicalSurveyMedicalSurveyOid?.no3Answer
                      : '-'}
                  </span>
                </span>
              </div>

              <div className='btns_group'>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <div
                    className={`gauge ${num === getMedicalSurveyMedicalSurveyOid?.no3Answer ? 'active' : ''}`}
                    key={num}
                  >
                    {num}
                  </div>
                ))}
              </div>
            </div>
          )}
          {getAdminMedicalSurveyForm?.no4UseYn === 'Y' && (
            <div className='input_group mb-30px'>
              <span className='mb-25px'>4. 약은 먹었나요?</span>
              <div className='radio_wrap mb-18px'>
                {data4?.map((item: any, index: number) => {
                  const isActive =
                    item.order === getMedicalSurveyMedicalSurveyOid?.no4Answer;
                  return (
                    <div
                      key={`no4-${index}`}
                      className={`radio_group ${isActive ? 'active' : ''}`}
                    >
                      <input
                        type='radio'
                        id={`op4-${index}`}
                        name='options4' // ✅ 그룹 분리
                        value={item.order}
                        checked={isActive}
                        disabled // ✅ 팝업이라 수정 불가
                      />
                      <label htmlFor={`op4-${index}`}>{item.content}</label>
                    </div>
                  );
                })}
                {getMedicalSurveyMedicalSurveyOid?.no4Answer === '예' && (
                  <>
                    <div>
                      [ 약이름 :{' '}
                      {getMedicalSurveyMedicalSurveyOid?.no4MedicineName
                        ? getMedicalSurveyMedicalSurveyOid?.no4MedicineName
                        : '-'}
                    </div>
                    <div>
                      먹은 시간 :{' '}
                      {getMedicalSurveyMedicalSurveyOid?.no4MealTime
                        ? getMedicalSurveyMedicalSurveyOid?.no4MealTime
                        : '-'}{' '}
                      ]
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
          {getAdminMedicalSurveyForm?.no5UseYn === 'Y' && (
            <div className={`input_group mb-30px`}>
              <span className='mb-25px'>
                5. 약이나 음식에 알레르기가 있나요?
              </span>
              <div className='radio_wrap mb-18px'>
                {data5?.map((item: any, index: number) => {
                  const isActive =
                    item.order === getMedicalSurveyMedicalSurveyOid?.no5Answer;
                  return (
                    <div
                      key={`no5-${index}`}
                      className={`radio_group ${isActive ? 'active' : ''}`}
                    >
                      <input
                        type='radio'
                        id={`op5-${index}`}
                        name='options5' // ✅ 그룹 분리
                        value={item.order}
                        checked={isActive}
                        disabled // ✅ 팝업이라 수정 불가
                      />
                      <label htmlFor={`op5-${index}`}>{item.content}</label>
                    </div>
                  );
                })}
                {getMedicalSurveyMedicalSurveyOid?.no5Answer === '있다.' && (
                  <>
                    <div>
                      [ 약이름 :{' '}
                      {getMedicalSurveyMedicalSurveyOid?.no5MedicineName
                        ? getMedicalSurveyMedicalSurveyOid?.no5MedicineName
                        : '-'}
                    </div>
                    <div>
                      음식 이름 :
                      {getMedicalSurveyMedicalSurveyOid?.no5FoodName
                        ? getMedicalSurveyMedicalSurveyOid?.no5FoodName
                        : '-'}{' '}
                      ]
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
          {getAdminMedicalSurveyForm?.no6UseYn === 'Y' && (
            <div className={`input_group mb-30px`}>
              <span className='mb-25px'>
                6. 보건선생님께 바라는 점이 있으면 적어주세요.
              </span>

              <div className='answer_wrap'>
                <p>
                  {getMedicalSurveyMedicalSurveyOid?.no6Answer
                    ? getMedicalSurveyMedicalSurveyOid?.no6Answer
                    : '-'}
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
};

export default QuestionnairePopup;
