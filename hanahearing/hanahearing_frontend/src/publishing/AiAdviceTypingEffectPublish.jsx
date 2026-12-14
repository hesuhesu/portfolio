import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import React, { useState, useEffect, useRef } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

export const AiAdviceTypingEffectPublish = () => {
  const [tab, setTab] = useState(6);

  const sections = [
    {
      title: '브랜드 / 모델명',
      content: '포낙 인피니오(상담 시 포낙원하심)\n시그니아ix+ cros',
    },
    {
      title: '권유 이유',
      content:
        '1) 인피니오\n스피치 인 노이즈\n→ 소음 환경에서도 말소리를 더 또렷하게 들려주는 기능입니다.\n노인성 난청은 특히 식당, 마트 같은 소란스러운 곳에서 대화가 어렵기 때문에 매우 유용합니다.\n\n오토센스 OS™\n→ 주변 환경을 자동으로 인식하고, 그에 맞게 보청기 설정을 조정해줍니다.\n예를 들어 조용한 집 안에서는 조용하게, 복잡한 거리에서는 또렷하게 자동 조정됩니다.\n\n리튬이온 충전 방식\n→ 매일 배터리 교체 없이 간편하게 충전할 수 있어 손 조작이 불편하신 어르신들이 사용하시기에 편리합니다. 하루 종일 사용해도 배터리가 충분합니다.이런 기능들이 실제로 노인성 난청으로 불편함을 겪는 분들의 생활에 많은 도움을 주며, 대화 이해도 향상에 크게 기여',
    },
    {
      title: '실질 멘트 예시',
      content:
        "1) \"아버님의 청력을 보면, 왼쪽 귀는 청력과 어음 인지력이 모두 거의 없으셔서 일반적인 보청기로는 도움을 드릴 수가 없습니다. 반면, 오른쪽 귀는 평균 청력이 약 58dB이고 말소리 이해도도 56점으로 상대적으로 의미 있는 청취가 가능한 상태입니다.이런 경우에는 '크로스 보청기'가 가장 적합한 해결책입니다.",
    },
    {
      title: '결과 및 반응',
      content:
        '1. 인피니오 오른쪽만 착용: 확실히 선명하게 들린다. 큰소리로 이야기 하지 않아도 대화 가능해짐, 왼쪽에서 얘기했을 때 만족도 떨어짐',
    },
  ];
  const [displayedTitles, setDisplayedTitles] = useState(
    sections.map(() => ''),
  );
  const [displayedContents, setDisplayedContents] = useState(
    sections.map(() => ''),
  );
  const [activeTitles, setActiveTitles] = useState(sections.map(() => false));
  const [completed, setCompleted] = useState(sections.map(() => false));

  const [currentSection, setCurrentSection] = useState(0);
  const [typingTitle, setTypingTitle] = useState(true);
  const [currentChar, setCurrentChar] = useState(0);

  useEffect(() => {
    if (currentSection >= sections.length) return;

    const section = sections[currentSection];
    const text = typingTitle ? section.title : section.content;

    const interval = setInterval(() => {
      if (currentChar < text.length) {
        if (typingTitle) {
          setDisplayedTitles((prev) => {
            const newArr = [...prev];
            newArr[currentSection] = text.slice(0, currentChar + 1);
            return newArr;
          });
          if (currentChar === 0) {
            setActiveTitles((prev) => {
              const newArr = [...prev];
              newArr[currentSection] = true;
              return newArr;
            });
          }
        } else {
          setDisplayedContents((prev) => {
            const newArr = [...prev];
            newArr[currentSection] = text.slice(0, currentChar + 1);
            return newArr;
          });
        }
        setCurrentChar((prev) => prev + 1);
      } else {
        clearInterval(interval);
        if (typingTitle) {
          setTypingTitle(false);
          setCurrentChar(0);
        } else {
          setCompleted((prev) => {
            const newArr = [...prev];
            newArr[currentSection] = true;
            return newArr;
          });
          setTypingTitle(true);
          setCurrentChar(0);
          setCurrentSection((prev) => prev + 1);
        }
      }
    }, 35);

    return () => clearInterval(interval);
  }, [currentChar, currentSection, typingTitle, sections]);

  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          {/* <div className="menu_logo_container type2"></div> */}
          <MenuPublish2 />
        </div>
        <div className="content_container">
          <HeaderPublish
            location={true}
            breadcrumb={true}
            b_title={'고객관리'}
            b_text1={'고객관리'}
            b_text2={'고객조회'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">브랜드 / 모델명</h3>

              <div className="custinq_wrapper">
                <div className="custinq_sidebar">
                  <div className="myaccordion">
                    <div className="myaccordion_header">
                      <div className="card_heading">T 착용중인 보청기</div>
                      <div className="myaccordion_toolbar">
                        <button className="btn btn-default p-0 ms-10px">
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/myaccordion_btn_up.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                    </div>
                    <div className="myaccordion_content"></div>
                  </div>
                </div>
                <div className="custinq_content">
                  <div className="flex-start-between">
                    <div className="my_btngroup_outer">
                      <ButtonGroup className="my_btngroup">
                        <Button variant="light">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/icon_btngrp_arrow.png'
                            }
                            alt=""
                          />
                        </Button>
                        <Button
                          className={tab == 1 ? 'btn1 active' : 'btn1'}
                          variant="light"
                          onClick={() => setTab(1)}
                        >
                          예약
                        </Button>
                        <Button
                          className={tab == 2 ? 'btn2 active' : 'btn2'}
                          variant="light"
                          onClick={() => setTab(2)}
                        >
                          상담
                        </Button>
                        <Button
                          className={tab == 3 ? 'btn3 active' : 'btn3'}
                          variant="light"
                          onClick={() => setTab(3)}
                        >
                          판매
                        </Button>
                        <Button
                          className={tab == 4 ? 'btn4 active' : 'btn4'}
                          variant="light"
                          onClick={() => setTab(4)}
                        >
                          수리
                        </Button>
                        <Button
                          className={tab == 5 ? 'btn5 active' : 'btn5'}
                          variant="light"
                          onClick={() => setTab(5)}
                        >
                          T
                        </Button>
                        <Button
                          className={tab == 6 ? 'btn7 active' : 'btn7'}
                          variant="light"
                          onClick={() => setTab(6)}
                        >
                          AI 상담
                        </Button>
                        <Button
                          className={tab == 7 ? 'btn6 active' : 'btn6'}
                          variant="light"
                          onClick={() => setTab(7)}
                        >
                          검색
                        </Button>
                      </ButtonGroup>
                    </div>
                  </div>

                  {tab == 6 && (
                    <div className="card mycard">
                      <div className="card-body">
                        <Tabs
                          defaultActiveKey="AI 추천상품"
                          className="my_tabs mb-20px"
                        >
                          <Tab eventKey="AI 상담" title="AI 상담"></Tab>

                          <Tab eventKey="AI 추천상품" title="AI 추천상품">
                            {sections.map((sec, idx) => (
                              <div
                                key={idx}
                                className={`ai_content_wrap ${completed[idx] ? 'completed' : ''}`}
                              >
                                <div className="ai_heading_title">
                                  <span
                                    className={`ai_heading_text ${
                                      activeTitles[idx] ? 'visible' : ''
                                    }`}
                                  >
                                    {displayedTitles[idx]}
                                  </span>
                                </div>
                                <div className="my_ai_textarea my_ai_textfield">
                                  {displayedContents[idx]
                                    .split('\n')
                                    .map((line, i) => (
                                      <React.Fragment key={i}>
                                        {line}
                                        {i <
                                          displayedContents[idx].split('\n')
                                            .length -
                                            1 && <br />}
                                      </React.Fragment>
                                    ))}
                                </div>
                              </div>
                            ))}
                          </Tab>

                          <Tab
                            eventKey="AI 상담 목록"
                            title="AI 상담 목록"
                          ></Tab>
                        </Tabs>
                      </div>
                    </div>
                  )}
                </div>
                <div className="custinq_sidebar">
                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">차트</div>
                      <div className="myaccordion_toolbar">
                        <button className="btn btn-default p-0 ms-10px">
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/myaccordion_btn_up.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
