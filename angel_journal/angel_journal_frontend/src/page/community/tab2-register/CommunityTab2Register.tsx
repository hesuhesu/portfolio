import { useLocation } from 'react-router-dom';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import SelectBox from '../../../common/components/basic/SelectBox';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useForm, Controller } from 'react-hook-form';
import {
  defaultPostCommunityQnaApiForm,
  PostCommunityQnaApiForm,
} from '../../../interface/community';
import { usePostCommunityQna } from '../../../hooks/community/usePostCommunityQna';
import { usePutCommunityQnaOid } from '../../../hooks/community/usePutCommunityQnaOid';
import { useEffect, useRef, useState } from 'react';
import EditorUc from '../../../common/components/editor/EditorUc';
import { METHOD_OPTIONS_USER } from '../../../common/types';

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

const CommunityTab2Register = () => {
  const location = useLocation();
  const isEdit = !!location.state?.oid;

  const { goToNavigation } = useGoToNavigation();
  const form = useForm<PostCommunityQnaApiForm>({
    defaultValues: defaultPostCommunityQnaApiForm,
  });

  const { mutate: postCommunityQna } = usePostCommunityQna();
  const { mutate: putCommunityQnaOid } = usePutCommunityQnaOid();

  useEffect(() => {
    if (location.state) {
      form.reset({
        ...defaultPostCommunityQnaApiForm,
        ...location.state,
      });
    }
  }, [location.state]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // 기존 파일
  const [existingFiles, setExistingFiles] = useState<ExistingFile[]>(() =>
    normalizeExistingFiles(location.state?.files),
  );

  // 새 파일(File 객체만 저장)
  const [addedFiles, setAddedFiles] = useState<File[]>([]);

  // 삭제할 기존 첨부 community_file OID
  const [deleteFileOids, setDeleteFileOids] = useState<number[]>([]);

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

  // 파일 삭제
  const handleDeleteFile = (
    row:
      | { isExisting: true; serverIndex: number; oid: number }
      | { isExisting: false; addedIndex: number },
  ) => {
    if (row.isExisting) {
      setDeleteFileOids((prev) => [...prev, row.oid]);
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
      oid: file.oid,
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

    // 수정이면 put
    if (isEdit) {
      putCommunityQnaOid({
        ...data,
        files: addedFiles,
        oid: location.state.oid,
        deleteFileOids,
      });
      return;
    }

    // 등록이면 post
    postCommunityQna({
      ...data,
      files: addedFiles,
    });
  };

  const handleGoToList = () => goToNavigation('community/tab-2', {}, true);
  const handleCancel = () => goToNavigation(-1, {}, true);

  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='커뮤니티' menu2='Q&A' showMenu3 menu3='작성' />
        <section className='page_contents_wrap'>
          <article className='flex_row g-25px mb-20px'>
            <div className='input_group mb-0px w-fit'>
              <span className='mb-25px'>분류</span>
              <SelectBox
                name='method'
                control={form.control}
                list={METHOD_OPTIONS_USER}
                className='w-150px z-index-501'
              />
            </div>
            <div className='input_group mb-0px'>
              <span>제목</span>
              <input
                type='text'
                className='my_input title_input'
                placeholder='제목을 입력해주세요.'
                {...form.register('title')}
              />
            </div>
          </article>
          <div className='input_group mb-25px'>
            <span className='mb-15px'>본문</span>
            <div className='text_editor_wrap mh-450px'>
              <EditorUc control={form.control} name='content' />
            </div>
            <div className='checkbox_group mt-15px mb-20px'>
              <Controller
                name='flag'
                control={form.control}
                render={({ field }) => (
                  <input
                    type='checkbox'
                    id='op1'
                    className='my_checkbox'
                    checked={field.value === '2'}
                    onChange={(e) => {
                      field.onChange(e.target.checked ? '2' : '1');
                    }}
                  />
                )}
              />
              <label htmlFor='op1' className='login_label f-666'>
                비밀글 작성
              </label>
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
    </>
  );
};

export default CommunityTab2Register;
