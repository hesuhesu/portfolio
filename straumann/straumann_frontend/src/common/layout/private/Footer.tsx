import { useState } from 'react';
import { useModal } from '../../hooks/useModal';

const Footer = () => {
  const { handleModal } = useModal();

  const [selected, setSelected] = useState('');

  const handleUrl = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const url = e.target.value;

    setSelected(url); // 👈 먼저 선택 반영

    handleModal({
      isOpen: true,
      title: '사이트 이동',
      contents: `${
        url === 'https://www.straumann.com/kr/ko/dental-professionals.html'
          ? '공식 홈페이지'
          : '스트라우만 샵'
      }으로 이동하시겠습니까?`,
      type: 'select',
      depth: 1,
      callback: () => {
        if (!url) return;
        window.open(url, '_blank');
        setSelected(''); // 👈 확인 시 초기화
      },
      closeAction2: () => {
        setSelected(''); // 👈 취소 시 초기화
      },
    });
  };

  return (
    <footer className='private_footer'>
      <div className='footer_contents_wrap flex_row_between_center'>
        {/* 텍스트 실제 정보로 변경 필요 */}
        <div className='left'>
          <span>
            <b>고객센터</b>
            T.02-2149-3800
          </span>
          <span>
            <b>이메일</b>
            cs.kr@straumann.com
          </span>
          <span>Copyright © 2024 STRAUMANN. All rights reserved</span>
        </div>
        <select
          className='my_select w-140px'
          value={selected}
          onChange={handleUrl}
        >
          <option value='' disabled>
            사이트 선택
          </option>
          <option value='https://www.straumann.com/kr/ko/dental-professionals.html'>
            공식 홈페이지
          </option>
          <option value='https://shop.straumann.com/kr/ko_kr'>
            스트라우만 샵
          </option>
        </select>
        {/* <CustomSelectC
          value={''}
          className='my_select w-140px h-25px'
          options={[
            {
              value:
                'https://www.straumann.com/kr/ko/dental-professionals.html',
              label: '공식 홈페이지',
            },
            {
              value: 'https://shop.straumann.com/kr/ko_kr',
              label: '스트라우만 샵',
            },
          ]}
          onSelect={(value) =>
            handleUrl({
              target: { value },
            } as React.ChangeEvent<HTMLSelectElement>)
          }
        /> */}
      </div>
    </footer>
  );
};

export default Footer;
