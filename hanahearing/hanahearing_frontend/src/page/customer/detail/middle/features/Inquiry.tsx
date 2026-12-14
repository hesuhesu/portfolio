import { Tab, Tabs } from 'react-bootstrap';
import InputTextUc from '../../../../../common/component/fields/text/InputTextUc';
import { useFormContext } from 'react-hook-form';
import InputSelectUc from '../../../../../common/component/fields/select/InputSelectUc';
import InputTextareaUc from '../../../../../common/component/fields/textarea/InputTextareaUc';
import { useEffect, useRef, useState } from 'react';
import { DefaultResType } from '../../../../../common/types/response';
import EmptyTr from '../../../../../common/component/EmptyTr';
import AiTypingList from './modal/Inquiry/AiTypingList';
import useGetCustomerConsult from '../hooks/useGetCustomerConsult';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import { useParams, useSearchParams } from 'react-router-dom';
import { LoadingWrapper } from '../../../../../common/wrapper/LoadingWrapper';
import { InquiryDetail } from './InquiryDetail';
import { useModal } from '../../../../../common/hooks/useModal';

interface Props {
  btnSave: () => any;
  getCustomerCustomerIdcustomerInfo: any;
  inquiryData?: DefaultResType['data'] | null;
}

export default function Inquiry({
  btnSave,
  getCustomerCustomerIdcustomerInfo,
  inquiryData,
}: Props) {
  const { handleModal } = useModal();
  const [urlSearchParams] = useSearchParams();
  const pageNo = urlSearchParams.get('pageNo') ?? 1;
  const { data: inquiryListData, isLoading } = useGetCustomerConsult({
    limit: 10,
    pageNo: Number(pageNo || 1),
    customerId: 0,
  });

  const {
    control,
    setValue,
    trigger,
    formState: { errors },
    getValues,
  } = useFormContext();
  const [activeTab, setActiveTab] = useState('AI 상담');
  const tabContainerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState<any | null>(null);

  const getAgeGroup = (birth: string): string => {
    if (!birth) return '';
    const birthYear = new Date(birth).getFullYear();
    const currentYear = new Date().getFullYear();
    const age = currentYear - birthYear;

    if (age < 20) return '10대';
    if (age < 30) return '20대';
    if (age < 40) return '30대';
    if (age < 50) return '40대';
    if (age < 60) return '50대';
    if (age < 70) return '60대';
    if (age < 80) return '70대';
    if (age < 90) return '80대';
    return '90대 이상';
  };

  useEffect(() => {
    setValue('name', getCustomerCustomerIdcustomerInfo?.name);
    const genderValue =
      getCustomerCustomerIdcustomerInfo?.gender === '1'
        ? '남성'
        : getCustomerCustomerIdcustomerInfo?.gender === '2'
          ? '여성'
          : '';
    setValue('customerGender', genderValue);
    const ageGroup = getAgeGroup(getCustomerCustomerIdcustomerInfo?.birth);
    setValue('customerAge', ageGroup);
  }, [getCustomerCustomerIdcustomerInfo, setValue]);

  const handleAISubmit = async () => {
    // console.log('name: ', getValues('name'));
    // if (!getValues('name')) {
    //   handleModal({
    //     isOpen: true,
    //     title: '알림',
    //     contents: '고객명을 입력해주세요.',
    //     type: 'warning',
    //   });
    //   return;
    // }

    // if (!getValues('mainComplaint')) {
    //   handleModal({
    //     isOpen: true,
    //     title: '알림',
    //     contents: '불편사항 / 주 호소를 입력해주세요.',
    //     type: 'warning',
    //   });
    //   return;
    // }

    setLoading(true);
    try {
      const valid = await trigger(); // 모든 필드 검증
      if (!valid) {
        setLoading(false);
        return;
      }
      await btnSave();
      setActiveTab('AI 추천상품');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // activeTab 변경 감지 후 스크롤 -> 임시 자동 스크롤 해제 고객사 피드백 오면 다시 해제 예정
  useEffect(() => {
    if (activeTab === 'AI 추천상품') {
      setTimeout(() => {
        tabContainerRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 50);
    }
  }, [activeTab]);

  return (
    <div className="card mycard mt-20px" ref={tabContainerRef}>
      <div className="card-body">
        {activeTab === 'AI 상담 목록' && selectedInquiry && (
          <button
            className="detail_back_btn"
            onClick={() => setSelectedInquiry(null)}
          >
            <img
              className="m-0"
              src={
                process.env.PUBLIC_URL + '/assets/icons/ai_detail_back_icon.svg'
              }
              alt="back button"
            />
          </button>
        )}
        <Tabs
          activeKey={activeTab}
          onSelect={(k) => setActiveTab(k || '')}
          defaultActiveKey="AI 상담"
          className={`my_tabs mb-20px ${activeTab === 'AI 상담 목록' && selectedInquiry ? 'my_list_tabs' : ''}`}
        >
          <Tab eventKey="AI 상담" title="AI 상담">
            <div className="ai_body">
              <div className="ai_content_wrap completed">
                <div className="ai_heading_title visible">
                  <span className="ai_heading_text visible">이름</span>
                </div>
                <InputTextUc
                  className="w-200px ms-5px"
                  control={control}
                  name={'name'}
                  rules={{ required: '이름을 입력해주세요.' }}
                />
                {errors.name && (
                  <p className="text-danger mt-5px mb-7px px-5px">
                    {typeof errors.name?.message === 'string'
                      ? errors.name.message
                      : ''}
                  </p>
                )}
              </div>
              <div className="ai_content_wrap completed">
                <div className="ai_heading_title visible">
                  <span className="ai_heading_text visible">성별</span>
                </div>
                <InputSelectUc
                  className="w-200px"
                  control={control}
                  name={'customerGender'}
                  rules={{ required: '성별을 선택해주세요.' }}
                >
                  <option value="" selected hidden>
                    선택
                  </option>
                  <option value="남성">남</option>
                  <option value="여성">여</option>
                </InputSelectUc>
                {errors.customerGender && (
                  <p className="text-danger mt-5px mb-7px px-5px">
                    {typeof errors.customerGender?.message === 'string'
                      ? errors.customerGender.message
                      : ''}
                  </p>
                )}
              </div>
              <div className="ai_content_wrap completed">
                <div className="ai_heading_title visible">
                  <span className="ai_heading_text visible">나이</span>
                </div>
                <InputSelectUc
                  className="w-200px"
                  control={control}
                  name={'customerAge'}
                  rules={{ required: '나이를 선택해주세요.' }}
                >
                  <option value="" hidden>
                    선택
                  </option>
                  <option value="10대">10대</option>
                  <option value="20대">20대</option>
                  <option value="30대">30대</option>
                  <option value="40대">40대</option>
                  <option value="50대">50대</option>
                  <option value="60대">60대</option>
                  <option value="70대">70대</option>
                  <option value="80대">80대</option>
                  <option value="90대">90대</option>
                  <option value="90대 이상">90대 이상</option>
                </InputSelectUc>
                {errors.customerAge && (
                  <p className="text-danger mt-5px mb-7px px-5px">
                    {typeof errors.customerAge?.message === 'string'
                      ? errors.customerAge.message
                      : ''}
                  </p>
                )}
              </div>
              <div className="ai_content_wrap completed">
                <div className="ai_heading_title visible">
                  <span className="ai_heading_text visible">
                    불편사항 / 주 호소
                  </span>
                </div>
                <InputTextareaUc
                  className={'h-200px'}
                  control={control}
                  name={'mainComplaint'}
                  rules={{ required: '불편사항 / 주 호소를 입력해주세요.' }}
                />
                {errors.mainComplaint && (
                  <p className="text-danger mt-5px mb-7px px-5px">
                    {typeof errors.mainComplaint?.message === 'string'
                      ? errors.mainComplaint.message
                      : ''}
                  </p>
                )}
              </div>

              <div className="ai_content_wrap completed">
                <div className="ai_heading_title visible">
                  <span className="ai_heading_text visible">
                    직업 또는 생활환경
                  </span>
                </div>
                <InputTextareaUc
                  className={'h-68px'}
                  control={control}
                  name={'occupationEnvironment'}
                  rules={{ required: '직업 또는 생활환경을 입력해주세요.' }}
                />
                {errors.occupationEnvironment && (
                  <p className="text-danger mt-5px mb-7px px-5px">
                    {typeof errors.occupationEnvironment?.message === 'string'
                      ? errors.occupationEnvironment.message
                      : ''}
                  </p>
                )}
              </div>

              <div className="ai_content_wrap completed">
                <div className="ai_heading_title visible">
                  <span className="ai_heading_text visible">
                    과거 착용 경험 여부
                  </span>
                </div>
                <InputTextareaUc
                  className={'h-68px'}
                  control={control}
                  name={'previousExperience'}
                  rules={{ required: '과거 착용 경험 여부를 입력해주세요.' }}
                />
                {errors.previousExperience && (
                  <p className="text-danger mt-5px mb-7px px-5px">
                    {typeof errors.previousExperience?.message === 'string'
                      ? errors.previousExperience.message
                      : ''}
                  </p>
                )}
              </div>

              <div className="ai_content_wrap completed">
                <div className="ai_heading_title visible">
                  <span className="ai_heading_text visible">기타 특이사항</span>
                </div>
                <InputTextareaUc
                  className={'h-200px'}
                  control={control}
                  name={'specialNotes'}
                  rules={{ required: '기타 특이사항을 입력해주세요.' }}
                />
                {errors.specialNotes && (
                  <p className="text-danger mt-5px mb-7px px-5px">
                    {typeof errors.specialNotes?.message === 'string'
                      ? errors.specialNotes.message
                      : ''}
                  </p>
                )}
              </div>
              <div className="ai_content_wrap completed">
                <div className="ai_heading_title visible">
                  <span className="ai_heading_text visible">청력 소견</span>
                </div>
                <InputTextareaUc
                  className={'h-200px'}
                  control={control}
                  name={'hearingFindings'}
                  rules={{ required: '청력 소견을 입력해주세요.' }}
                />
                {errors.hearingFindings && (
                  <p className="text-danger mt-5px mb-7px px-5px">
                    {typeof errors.hearingFindings?.message === 'string'
                      ? errors.hearingFindings.message
                      : ''}
                  </p>
                )}
              </div>
            </div>
            <div className="flex-center-end">
              <button
                className="btn btn-primary w-90px h-40px btn_sm"
                onClick={handleAISubmit}
              >
                AI 상담
              </button>
            </div>
          </Tab>

          <Tab eventKey="AI 추천상품" title="AI 추천상품">
            <div className="">
              {inquiryData?.result?.detailList?.length ? (
                <AiTypingList items={inquiryData.result} />
              ) : (
                <EmptyTr />
              )}
            </div>
          </Tab>

          <Tab eventKey="AI 상담 목록" title="AI 상담 목록">
            <LoadingWrapper isLoading={isLoading}>
              {selectedInquiry ? (
                <InquiryDetail
                  item={selectedInquiry}
                  onBack={() => setSelectedInquiry(null)}
                />
              ) : (
                <>
                  <ul className="ai_quest_list_wrap mb-4">
                    {inquiryListData?.list &&
                    inquiryListData.list.length > 0 ? (
                      inquiryListData?.list?.map((item, index) => (
                        <li
                          className="flex-center-between ai_quest_list pointer"
                          onClick={() => setSelectedInquiry(item)}
                        >
                          <p className="ai_quest_title">{item.title}</p>
                          <button className="btn btn-default p-0 my_ai_list_btn">
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/ai_ico_prev.png'
                              }
                              alt="제목 화살표 아이콘"
                            />
                          </button>
                        </li>
                      ))
                    ) : (
                      <EmptyTr />
                    )}
                  </ul>
                  <div className="row mt-25px">
                    <div className="col-4"></div>
                    <div className="col-4">
                      <PaginationMain
                        totalCount={inquiryListData?.totalCount || 0}
                      />
                    </div>
                  </div>
                </>
              )}
            </LoadingWrapper>
          </Tab>
        </Tabs>
      </div>
    </div>
  );
}
