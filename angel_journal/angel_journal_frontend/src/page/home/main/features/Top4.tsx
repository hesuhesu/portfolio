import { useEffect, useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import { GetDiaryForm } from '../../../../interface/diary';
import { usePutDiaryBannerContent } from '../../../../hooks/diary/usePutDiaryBannerContent';

const displayTabTitle = (name: string | null | undefined): string => {
  if (name == null || name === '') {
    return '\u00A0';
  }
  return name;
};

const Top4 = ({ getDiary }: { getDiary: GetDiaryForm }) => {
  const [key, setKey] = useState<string>('0');

  // 본문 텍스트
  const [text, setText] = useState<string>('');
  const [text2, setText2] = useState<string>('');

  // 제목 텍스트
  const [textName, setTextName] = useState<string>('');
  const [text2Name, setText2Name] = useState<string>('');

  // 제목 수정모드
  const [editName1, setEditName1] = useState(false);
  const [editName2, setEditName2] = useState(false);

  const { mutate: putDiaryBannerContent } = usePutDiaryBannerContent();

  useEffect(() => {
    if (!getDiary?.diaryOid) return;
    setText(getDiary?.memo1 ?? '');
    setText2(getDiary?.memo2 ?? '');
    setTextName(getDiary?.memo1Name ?? '');
    setText2Name(getDiary?.memo2Name ?? '');
  }, [
    getDiary?.diaryOid,
    getDiary?.date,
    getDiary?.memo1Name,
    getDiary?.memo2Name,
  ]);

  // 본문 저장
  const handleBlur = (
    value: string,
    type: 'A' | 'B',
    originalValue?: string,
  ) => {
    if (value.trim() === originalValue?.trim()) return;

    putDiaryBannerContent({
      schoolSub: getDiary?.schoolSub,
      content: value,
      type,
      date: getDiary?.date,
      schoolOid: getDiary?.schoolOid,
    });
  };

  // 제목 저장
  const handleTitleBlur = (
    value: string,
    type: 'A_NAME' | 'B_NAME',
    originalValue?: string,
    setEditMode?: (v: boolean) => void,
  ) => {
    if (value.trim() === originalValue?.trim()) {
      setEditMode?.(false);
      return;
    }

    putDiaryBannerContent({
      schoolSub: getDiary?.schoolSub,
      content: value,
      type,
      date: getDiary?.date,
      schoolOid: getDiary?.schoolOid,
    });

    setEditMode?.(false);
  };

  return (
    <article className='main_top3'>
      <Tabs
        fill
        activeKey={key}
        className='my_table_tabs main_top3_tabs'
        onSelect={(k) => {
          if (k !== null) setKey(k);
        }}
      >
        {/* ---------------------
            TAB 0
        --------------------- */}
        <Tab
          eventKey='0'
          title={
            <span className='tab_title_wrapper'>
              {/* 제목 수정 input */}
              {editName1 ? (
                <input
                  autoFocus
                  className='tab_title_input'
                  value={textName}
                  onChange={(e) => setTextName(e.target.value)}
                  onBlur={() =>
                    handleTitleBlur(
                      textName,
                      'A_NAME',
                      getDiary?.memo1Name,
                      setEditName1,
                    )
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter')
                      handleTitleBlur(
                        textName,
                        'A_NAME',
                        getDiary?.memo1Name,
                        setEditName1,
                      );
                    if (e.key === 'Escape') setEditName1(false);
                  }}
                />
              ) : (
                <>
                  {displayTabTitle(textName)}
                  {key === '0' && (
                    <span
                      className='tab_edit_btn'
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditName1(true);
                      }}
                    />
                  )}
                </>
              )}
            </span>
          }
        >
          <div className='textarea_wrap'>
            <textarea
              value={text}
              placeholder='메모를 입력해주세요.'
              onChange={(e) => setText(e.target.value)}
              onBlur={() => handleBlur(text, 'A', getDiary?.memo1)}
            ></textarea>
          </div>
        </Tab>

        {/* ---------------------
            TAB 1
        --------------------- */}
        <Tab
          eventKey='1'
          title={
            <span className='tab_title_wrapper'>
              {editName2 ? (
                <input
                  autoFocus
                  className='tab_title_input'
                  value={text2Name}
                  onChange={(e) => setText2Name(e.target.value)}
                  onBlur={() =>
                    handleTitleBlur(
                      text2Name,
                      'B_NAME',
                      getDiary?.memo2Name,
                      setEditName2,
                    )
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter')
                      handleTitleBlur(
                        text2Name,
                        'B_NAME',
                        getDiary?.memo2Name,
                        setEditName2,
                      );
                    if (e.key === 'Escape') setEditName2(false);
                  }}
                />
              ) : (
                <>
                  {displayTabTitle(text2Name)}
                  {key === '1' && (
                    <span
                      className='tab_edit_btn'
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditName2(true);
                      }}
                    />
                  )}
                </>
              )}
            </span>
          }
        >
          <div className='textarea_wrap'>
            <textarea
              value={text2}
              placeholder='메모를 입력해주세요.'
              onChange={(e) => setText2(e.target.value)}
              onBlur={() => handleBlur(text2, 'B', getDiary?.memo2)}
            ></textarea>
          </div>
        </Tab>
      </Tabs>
    </article>
  );
};

export default Top4;
