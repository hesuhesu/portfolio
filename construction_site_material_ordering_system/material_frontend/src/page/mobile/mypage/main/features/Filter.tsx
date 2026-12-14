import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useModal } from '../../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../../common/state';
import { formatPhoneNumber } from '../../../../../common/utils/formatPhoneNumber';
import { usePatchMyPageCeoName } from '../../../../../hooks/mypage/usePatchMyPageCeoName';

const Filter = ({
  setKeyword,
}: {
  setKeyword: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const jwt = useAtomValue(jwtInfo);

  const { handleModal } = useModal();

  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const { register, handleSubmit, reset } = useForm<{
    ceoname: string;
  }>({
    defaultValues: {
      ceoname: jwt?.ceoName ?? '',
    },
  });
  const { mutate: patchMyPageCeoName } = usePatchMyPageCeoName();

  useEffect(() => {
    if (!jwt) return;
    reset({
      ceoname: jwt?.ceoName ?? '',
    });
  }, [jwt]);

  const handleKeyword = () => setKeyword(searchKeyword);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const onSubmit = (ceoname: string) => {
    if (ceoname.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '대표자 이름을 입력해주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: '대표자 이름을 수정하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        patchMyPageCeoName(ceoname, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              setIsEditing(false);
            }
          },
        });
      },
    });
  };

  return (
    <>
      <section className='mo_filter_sec mb-16px'>
        <div className='grey_bg mb-16px'>
          <p className='user'>
            <span>
              <b>{jwt?.uname ?? '-'}</b>
            </span>
            <span>{dayjs().format('YYYY.MM.DD')}</span>
          </p>
          <p className='email'>
            <span>{jwt?.uemail ?? '-'}</span>
          </p>
          <p className='phone'>
            <span>{jwt?.uphone ? formatPhoneNumber(jwt?.uphone) : '-'}</span>
          </p>
          {/* <p className='company'>
            <span>(주)자재발주시스템</span>
            <span>
              대표자
              <button className='edit' />
            </span>
          </p> */}
        </div>

        <div className='flex_row_center g-10px'>
          <div className='sc_input_wrap'>
            <input
              type='text'
              className='my_input search_input'
              placeholder='현장명'
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleKeyword();
              }}
            />
            <button
              className='search-btn-icon'
              type='button'
              onClick={handleKeyword}
            />
          </div>
          {/* {isEditing ? (
            <input
              type='text'
              className='my_input w-140px'
              placeholder='대표자명'
              {...register('ceoname')}
            />
          ) : (
            <input
              type='text'
              className='my_input w-140px'
              placeholder='대표자명'
              disabled
              value={jwt?.ceoName ?? ''}
            />
          )} */}
          {/* {isEditing ? (
            <button
              className='confirm-btn'
              type='button'
              onClick={handleSubmit(({ ceoname }) => onSubmit(ceoname))}
            />
          ) : (
            <button
              className='edit-btn'
              type='button'
              onClick={handleEditToggle}
            />
          )} */}
        </div>
      </section>
    </>
  );
};

export default Filter;
