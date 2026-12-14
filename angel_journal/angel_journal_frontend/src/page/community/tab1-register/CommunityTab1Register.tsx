import { useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import EditorUc from '../../../common/components/editor/EditorUc';
import {
  defaultPostOwnerCommunityNoticeApiForm,
  PostOwnerCommunityNoticeApiForm,
} from '../../../interface/owner-community';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useEffect, useRef, useState } from 'react';
import { usePostOwnerCommunityNotice } from '../../../hooks/owner-community/usePostOwnerCommunityNotice';
import { useLocation } from 'react-router-dom';
import { usePutOwnerCommunityNoticeOid } from '../../../hooks/owner-community/usePutOwnerCommunityNoticeOid';

// 기존 파일 형태 (serverIndex: 로컬 0-based — 전송 시 +1 로 API 1-based deleteFileIndexes 와 맞춤)
interface ExistingFile {
  oid: number;
  originName: string;
  serverIndex: number;
}

function normalizeExistingFiles(
  files: Array<{ oid: number; originName: string; index?: number }> | undefined,
): ExistingFile[] {
  if (!files?.length) return [];
  return files.map((f, i) => ({
    oid: f.oid,
    originName: f.originName,
    serverIndex: typeof f.index === 'number' ? f.index - 1 : i,
  }));
}

const formatDateTimeLocal = (date: Date) => {
  const pad = (v: number) => String(v).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate(),
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const CommunityTab1Register = () => {
  const location = useLocation();
  const isEdit = !!location.state?.oid;

  const { goToNavigation } = useGoToNavigation();
  const form = useForm<PostOwnerCommunityNoticeApiForm>({
    defaultValues: defaultPostOwnerCommunityNoticeApiForm,
  });
  const popupYn = form.watch('popupYn');

  const { mutate: postOwnerCommunityNotice } = usePostOwnerCommunityNotice();
  const { mutate: putOwnerCommunityNoticeOid } =
    usePutOwnerCommunityNoticeOid();

  useEffect(() => {
    if (location.state) {
      form.reset({
        ...defaultPostOwnerCommunityNoticeApiForm,
        ...location.state,
      });
    }
  }, [location.state]);

  useEffect(() => {
    if (isEdit) return;

    const now = new Date();
    const plus7Days = new Date(now);
    plus7Days.setDate(plus7Days.getDate() + 7);

    const currentStart = form.getValues('popupStartAt');
    const currentEnd = form.getValues('popupEndAt');

    form.setValue('popupStartAt', currentStart || formatDateTimeLocal(now));
    form.setValue('popupEndAt', currentEnd || formatDateTimeLocal(plus7Days));
  }, [isEdit, form]);

  useEffect(() => {
    if (popupYn !== 'Y') return;

    const now = new Date();
    const plus7Days = new Date(now);
    plus7Days.setDate(plus7Days.getDate() + 7);

    const currentPriority = form.getValues('popupPriority');
    const currentStart = form.getValues('popupStartAt');
    const currentEnd = form.getValues('popupEndAt');

    if (!currentPriority || currentPriority < 1) {
      form.setValue('popupPriority', 1);
    }
    if (!currentStart) {
      form.setValue('popupStartAt', formatDateTimeLocal(now));
    }
    if (!currentEnd) {
      form.setValue('popupEndAt', formatDateTimeLocal(plus7Days));
    }
  }, [popupYn, form]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // 기존 파일
  const [existingFiles, setExistingFiles] = useState<ExistingFile[]>(() =>
    normalizeExistingFiles(location.state?.files),
  );

  // 새 파일(File 객체만 저장)
  const [addedFiles, setAddedFiles] = useState<File[]>([]);

  // 삭제된 기존 파일 index
  const [deleteIndexes, setDeleteIndexes] = useState<number[]>([]);

  // 파일 업로드
  const handleAddFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const totalCount = existingFiles.length + addedFiles.length;
    const allowCount = Math.min(5 - totalCount, e.target.files.length);
    if (allowCount <= 0) return;

    const newFiles = Array.from(e.target.files).slice(0, allowCount);

    setAddedFiles((prev) => [...prev, ...newFiles]);
    e.target.value = '';
  };

  // 파일 삭제 (기존 파일은 화면 순번이 아니라 serverIndex로 서버와 맞춤)
  const handleDeleteFile = (
    row:
      | { isExisting: true; serverIndex: number }
      | { isExisting: false; addedIndex: number },
  ) => {
    if (row.isExisting) {
      setDeleteIndexes((prev) => [...prev, row.serverIndex]);
      setExistingFiles((prev) =>
        prev.filter((f) => f.serverIndex !== row.serverIndex),
      );
      return;
    }
    setAddedFiles((prev) => prev.filter((_, i) => i !== row.addedIndex));
  };

  // 렌더링 목록 = 기존파일 + 새로 추가된 파일
  const combinedFiles = [
    ...existingFiles.map((file) => ({
      name: file.originName,
      isExisting: true as const,
      serverIndex: file.serverIndex,
    })),
    ...addedFiles.map((file, addedIndex) => ({
      name: file.name,
      isExisting: false as const,
      addedIndex,
    })),
  ];

  // 등록 / 수정 요청
  const handleRegister = () => {
    const data = form.getValues();

    // 수정 모드일 때만 기존 파일 삭제 index 포함
    if (isEdit) {
      putOwnerCommunityNoticeOid({
        ...data,
        files: addedFiles,
        oid: location.state.oid,
        deleteFileIndexes: deleteIndexes,
      });
      return;
    }
    postOwnerCommunityNotice({ ...data, files: addedFiles });
  };

  const handleGoToList = () => goToNavigation('community/tab-1', {}, true);
  const handleCancel = () => goToNavigation(-1, {}, true);

  return (
    <div className='common_page_wrap2'>
      <PageLocalNav menu1='커뮤니티' menu2='공지사항' showMenu3 menu3='작성' />
      <section className='page_contents_wrap'>
        <div className='input_group mb-20px'>
          <div className='flex_row_between mb-10px'>
            <p className='mini_title mb-0px'>제목</p>
            <div className='radio_wrap'>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='op1'
                  name='flag'
                  checked={form.watch('flag') === '1'}
                  onChange={() => form.setValue('flag', '1')}
                />
                <label htmlFor='op1'>공개</label>
              </div>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='op2'
                  name='flag'
                  checked={form.watch('flag') === '2'}
                  onChange={() => form.setValue('flag', '2')}
                />
                <label htmlFor='op2'>비공개</label>
              </div>
            </div>
          </div>
          <input
            type='text'
            className='my_input title_input'
            placeholder='제목을 입력해주세요.'
            {...form.register('title')}
          />
          <p className='mini_title mt-15px mb-10px'>팝업 노출 설정</p>
          <div
            className='mb-10px'
            style={{
              border: '1px solid #e8edf3',
              borderRadius: '10px',
              background: '#f8fbff',
              padding: '14px 16px',
            }}
          >
            <div
              className='flex_row mb-10px'
              style={{ alignItems: 'center', gap: '12px', justifyContent: 'flex-start' }}
            >
              <span
                className='filter_text'
                style={{ minWidth: '70px', fontWeight: 600, color: '#2f3b4a' }}
              >
                노출 여부
              </span>
              <div className='radio_wrap'>
                <div className='radio_group'>
                  <input
                    type='radio'
                    id='popup-op1'
                    name='popupYn'
                    checked={form.watch('popupYn') === 'Y'}
                    onChange={() => form.setValue('popupYn', 'Y')}
                  />
                  <label htmlFor='popup-op1'>팝업 노출</label>
                </div>
                <div className='radio_group'>
                  <input
                    type='radio'
                    id='popup-op2'
                    name='popupYn'
                    checked={form.watch('popupYn') !== 'Y'}
                    onChange={() => form.setValue('popupYn', 'N')}
                  />
                  <label htmlFor='popup-op2'>팝업 미노출</label>
                </div>
              </div>
            </div>

            {form.watch('popupYn') === 'Y' && (
              <>
                <div
                  className='flex_row mb-10px'
                  style={{
                    alignItems: 'center',
                    gap: '12px',
                    justifyContent: 'flex-start',
                  }}
                >
                  <span
                    className='filter_text'
                    style={{ minWidth: '70px', fontWeight: 600, color: '#2f3b4a' }}
                  >
                    순서
                  </span>
                  <input
                    type='number'
                    className='my_input'
                    style={{ width: '120px' }}
                    min={1}
                    placeholder='1'
                    value={form.watch('popupPriority') ?? 1}
                    onChange={(e) =>
                      form.setValue('popupPriority', Number(e.target.value || 1))
                    }
                  />
                </div>

                <div
                  className='flex_row'
                  style={{
                    alignItems: 'center',
                    gap: '12px',
                    justifyContent: 'flex-start',
                  }}
                >
                  <span
                    className='filter_text'
                    style={{ minWidth: '70px', fontWeight: 600, color: '#2f3b4a' }}
                  >
                    게시 기간
                  </span>
                  <input
                    type='datetime-local'
                    className='my_input'
                    style={{ width: '220px' }}
                    value={form.watch('popupStartAt') ?? ''}
                    onChange={(e) => form.setValue('popupStartAt', e.target.value)}
                  />
                  <span style={{ color: '#6b7280' }}>~</span>
                  <input
                    type='datetime-local'
                    className='my_input'
                    style={{ width: '220px' }}
                    value={form.watch('popupEndAt') ?? ''}
                    min={form.watch('popupStartAt') || undefined}
                    onChange={(e) => form.setValue('popupEndAt', e.target.value)}
                  />
                </div>
              </>
            )}
          </div>
        </div>

        <div className='input_group mb-25px'>
          <span className='mb-15px'>본문</span>
          <div className='text_editor_wrap mh-450px'>
            <EditorUc control={form.control} name='content' />
          </div>

          <span className='mtb-15px'>첨부파일 (최대 5개)</span>
          <div
            className='file_upload_wrap mb-15px pointer flex_center'
            onClick={() => fileInputRef.current?.click()}
            style={{ cursor: 'pointer' }}
          >
            <input
              type='file'
              multiple
              style={{ display: 'none' }}
              ref={fileInputRef}
              onChange={handleAddFile}
            />
            <button className='file_add' type='button'>
              <img
                alt='icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/file_upload_icon.svg`}
              />
            </button>
            <span>파일을 첨부해주세요.</span>
          </div>

          <div className='comment_file_sec2'>
            <span>첨부파일</span>
            <ul className='comment_file_list'>
              {combinedFiles.map((file) => (
                <li
                  key={
                    file.isExisting
                      ? `ex-${file.serverIndex}`
                      : `new-${file.addedIndex}`
                  }
                >
                  <div className='add_text'>
                    {file.name}
                    <button
                      type='button'
                      className='delete_icon'
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteFile(file);
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className='flex_row_between'>
          <TotalBtn
            btnText='목록'
            className='line w-95px h-46px'
            onClick={handleGoToList}
          />
          <div className='flex_row g-8px'>
            <TotalBtn
              btnText='취소'
              className='line w-95px h-46px'
              onClick={handleCancel}
            />
            <TotalBtn
              btnText='등록'
              className='color1 color1_2 w-92px h-46px'
              onClick={handleRegister}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default CommunityTab1Register;
