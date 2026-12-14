import { useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { GetSymptomAllForm } from '../../../../interface/symptom-log';

const Filter = ({
  keyword,
  setKeyword,
  data,
}: {
  keyword: string;
  setKeyword: (str: string) => void;
  data: GetSymptomAllForm[];
}) => {
  const [word, setWord] = useState<string>(keyword);

  const [isNotFound, setIsNotFound] = useState<boolean>(false);

  const handleSearch = () => {
    setKeyword(word.trim());

    // 완전 일치하는 병명만 찾기
    const found = data?.some((category) =>
      category.list.some((item) => item.symptom === word.trim()),
    );

    setIsNotFound(!found);
  };

  return (
    <>
      <section className='filter_wrap'>
        <div className='filter_contents'>
          <span className='filter_text'>병명</span>
          <input
            type='text'
            className='my_input w-230px'
            placeholder='병명을 입력해주세요.'
            value={word}
            onChange={(e) => setWord(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSearch();
              }
            }}
          />
          <TotalBtn
            btnText='검색'
            className='color2 w-70px filter_btn me-10px'
            onClick={handleSearch}
          />
          {isNotFound && (
            <p className='filter_error'>검색한 병명을 찾을 수 없습니다.</p>
          )}
        </div>
      </section>
    </>
  );
};

export default Filter;
