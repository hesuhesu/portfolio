import React, { useState } from 'react';
import PwInputGroupublish from '../../common/components/input/PwInputGroupublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import { Tab, Tabs } from 'react-bootstrap';
import InputBtnGroupPublish from '../../common/components/input/InputBtnGroupPublish';
import TextInputGroupPublish from '../../common/components/input/TextInputGroupPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';

const MyInfoPublish2 = () => {
  const [activeTab, setActiveTab] = useState<string>('school1');

  return (
    <main className='myinfo_wrap'>
      <div className='myinfo_contents_wrap w-800px'>
        <div className='logo_wrap'>
          <img
            alt='logo'
            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo.svg`}
            className='intro_logo_img'
          />
          <span>학교 보건 기록 시스템</span>
        </div>
        <div className='myinfo_contents'>
          <h2>내 정보 확인</h2>
          <Tabs defaultActiveKey='학교 정보 입력' className='my_main_tabs'>
            <Tab eventKey='학교 정보 입력' title='학교 정보 입력'>
              <p className='tab_sub_guide_text'>
                소속된 학교를 선택하면, 해당 학교의 정보가 표시됩니다.
              </p>
              <article className='mini_tabs_wrap'>
                <Tabs
                  defaultActiveKey='school1'
                  className='my_info_tabs'
                  activeKey={activeTab}
                  onSelect={(key) => setActiveTab(key || 'school1')}
                >
                  <Tab eventKey='school1' title='한국디지털고등학교' />
                  <Tab eventKey='school2' title='충남고등학교' />
                  <Tab eventKey='school3' title='화성고등학교' />
                  <Tab eventKey='school4' title='우신고등학교' />
                  <Tab eventKey='school5' title='힐링초등학교' />
                </Tabs>
                <button className='tab_add_btn'>+</button>
              </article>
              {activeTab === 'school1' && (
                <>
                  <InputBtnGroupPublish
                    labeltext='학교명'
                    btnText='검색'
                    btnClass='color2'
                    inputClass='myinfo_input'
                    disabled
                  />
                  <TextInputGroupPublish
                    labeltext='사업자번호'
                    inputClass='myinfo_input'
                    disabled
                  />
                  <div className='input_group'>
                    <span>학교급</span>
                    <SelectBoxPublish />
                    <div className='checkbox_wrap'>
                      <div className='checkbox_group '>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op1'
                        />
                        <label htmlFor='op1' className='login_label'>
                          유치원
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op2'
                        />
                        <label htmlFor='op2' className='login_label'>
                          초등학교
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op3'
                        />
                        <label htmlFor='op3' className='login_label'>
                          중학교
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op4'
                        />
                        <label htmlFor='op4' className='login_label'>
                          고등학교
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className='input_group'>
                    <span>주소</span>
                    <div className='input_btn_group'>
                      <input
                        type='text'
                        className='my_input postal_code'
                        placeholder='우편번호'
                      />
                      <input
                        type='text'
                        className='my_input'
                        placeholder='주소를 검색해주세요.'
                      />
                      <button className='input_btn color2'>검색</button>
                    </div>
                    <input
                      type='text'
                      className='my_input mt-10px'
                      placeholder='상세주소를 입력해주세요.'
                    />
                  </div>
                  <TextInputGroupPublish
                    labeltext='보건실 연락처'
                    Placeholder='보건실 연락처를 입력해주세요.'
                    className='mb-25px'
                  />
                  <div className='guide_text_wrap mb-30px'>
                    <div className='guide_icon'></div>
                    <p>
                      학교 변경시 변경된 학교로 수정해주세요.
                      <br />
                      소속 학교가 없는 경우 ‘학교대기’를 선택해주세요.
                    </p>
                  </div>
                </>
              )}
              <div className='flex_end g-10px'>
                <TotalBtnPublish
                  btnText='학교대기'
                  className='color2 w-100px h-46px'
                />
                <TotalBtnPublish
                  btnText='저장'
                  className='color1 w-100px h-46px'
                />
              </div>
            </Tab>
            <Tab eventKey='내 정보 관리' title='내 정보 관리'>
              <h3 className='title underline mt-20px mb-20px'>내 정보 관리</h3>
              <div className='sec_1004bang_account_myinfo'>
                <b>천사방ID</b>
                <h5>1004bang</h5>
              </div>
              <TextInputGroupPublish labeltext='성명' />
              <TextInputGroupPublish labeltext='연락처' />
              <TextInputGroupPublish labeltext='이메일' />
              <PwInputGroupublish pwLabelText='비밀번호 변경' />
              <PwInputGroupublish pwLabelText='비밀번호 확인' />
              <div className='input_group'>
                <span>서명</span>
                <TotalBtnPublish
                  btnText='서명 등록'
                  className='color2 w-180px h-46px'
                />
              </div>
              <div className='input_group mb-30px'>
                <span>로그인 기록 확인</span>
                <TotalBtnPublish
                  btnText='기록 보기'
                  className='color2 w-180px h-46px'
                />
              </div>
              <div className='flex_end g-10px'>
                <TotalBtnPublish
                  btnText='천사일지 사용해지'
                  className='line w-150px h-46px'
                />
                <TotalBtnPublish
                  btnText='저장'
                  className='color1 w-100px h-46px'
                />
              </div>
            </Tab>
          </Tabs>
        </div>
      </div>
    </main>
  );
};

export default MyInfoPublish2;
