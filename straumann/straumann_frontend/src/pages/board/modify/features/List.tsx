import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import FileDropZone from '../../../../common/components/dnd/FileDropZone';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { getFileServerBaseUrl } from '../../../../common/utils/getFileServerBaseUrl';
import { usePatchBoard } from '../../../../hooks/게시판/usePatchBoard';
import {
  GetBoardIdForm,
  GetBoardIdFormFile,
  PatchBoardApiForm,
} from '../../../../interfaces/게시판';

const url = getFileServerBaseUrl();

const List = ({ getBoardId }: { getBoardId: GetBoardIdForm }) => {
  const [files, setFiles] = useState<File[]>([]);

  const { register, handleSubmit, reset } = useForm<PatchBoardApiForm>();

  const { mutate: patchBoard } = usePatchBoard();

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  useEffect(() => {
    if (!getBoardId) return;

    const initFiles = async () => {
      if (!getBoardId.file) return;

      const fileList = await Promise.all(
        getBoardId.file.map((file: GetBoardIdFormFile) => convertToFile(file)),
      );

      setFiles(fileList);
    };

    reset({ ...getBoardId });
    initFiles();
  }, [getBoardId, reset]);

  const handleBack = () =>
    goToNavigation(`board/detail/${getBoardId?.id}`, {}, true);

  const convertToFile = async (file: GetBoardIdFormFile) => {
    const fileUrl = `${url}/Board/${file.boardId}/${file.url}`;

    const response = await fetch(fileUrl);
    const blob = await response.blob();

    return new File([blob], file.originalName, {
      type: blob.type,
    });
  };

  const handleDownloadFile = (file: File) => {
    setPreview(null);
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleRemoveFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
  };

  const onSubmit = (data: PatchBoardApiForm) => {
    if (data?.title?.trim() === '' || data?.content?.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '제목과 내용을 입력해주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: '게시글을 수정하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        patchBoard(
          { ...data, files: files },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                goToNavigation(`board/detail/${getBoardId?.id}`, {}, true);
              }
            },
          },
        );
      },
    });
  };

  const [preview, setPreview] = useState<{
    url: string;
    x: number;
    y: number;
  } | null>(null);

  const isImageFile = (fileName: string) => {
    return /\.(jpg|jpeg|png|gif|webp|bmp|svg)$/i.test(fileName);
  };

  const handleMouseEnterFile = (e: React.MouseEvent, file: File) => {
    if (!isImageFile(file.name)) return;

    const rect = (e.target as HTMLElement).getBoundingClientRect();

    const objectUrl = URL.createObjectURL(file);

    setPreview({
      url: objectUrl,
      x: rect.right + 10,
      y: rect.top,
    });
  };

  const handleMouseLeave = () => {
    if (preview?.url) {
      URL.revokeObjectURL(preview.url);
    }
    setPreview(null);
  };

  return (
    <>
      {preview && (
        <div
          style={{
            position: 'fixed',
            top: preview.y,
            left: preview.x,
            zIndex: 9999,
            background: '#fff',
            border: '1px solid #ddd',
            padding: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            borderRadius: '6px',
          }}
        >
          <img
            src={preview.url}
            alt='preview'
            style={{
              maxWidth: '300px',
              maxHeight: '300px',
              objectFit: 'contain',
            }}
          />
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)}>
        <section className='main_contents'>
          <h5 className='sub_title'>기본정보</h5>
          <table className='my_table col_table mb-20px'>
            <colgroup>
              <col style={{ width: '180px' }} />
            </colgroup>
            <tbody>
              <tr>
                <th>
                  제목<span className='required'>*</span>
                </th>
                <td>
                  <input
                    type='text'
                    className='my_input'
                    placeholder='제목을 입력해주세요.'
                    {...register('title')}
                  />
                </td>
              </tr>
              <tr>
                <th>첨부파일</th>
                <td>
                  <FileDropZone
                    files={files}
                    onChange={setFiles}
                    format={['pdf', 'excel', 'image', 'word']}
                  />
                  {files.length > 0 && (
                    <div className='board_file_wrap mt-5px'>
                      {files.map((file, index) => (
                        <a
                          className='board_file mr-5px'
                          onClick={() => handleDownloadFile(file)}
                          onMouseEnter={(e) => handleMouseEnterFile(e, file)}
                          onMouseLeave={handleMouseLeave}
                          onMouseMove={(e) => {
                            setPreview((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    x: e.clientX + 15,
                                    y: e.clientY + 15,
                                  }
                                : null,
                            );
                          }}
                        >
                          <span>{file.name}</span>
                          <button
                            type='button'
                            className='file_del_btn'
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveFile(index);
                            }}
                          />
                        </a>
                      ))}
                    </div>
                  )}
                </td>
              </tr>
              <tr>
                <th>
                  내용<span className='required'>*</span>
                </th>
                <td>
                  <textarea
                    id=''
                    className='my_textarea minh-540px'
                    placeholder='내용을 입력해 주세요.'
                    {...register('content')}
                  ></textarea>
                </td>
              </tr>
            </tbody>
          </table>
          <div className='flex_end g-8px'>
            <TotalBtn btnText='취소' className='grey1' onClick={handleBack} />
            <TotalBtn
              btnText='저장 '
              className='color1'
              type='submit'
              onClick={handleSubmit(onSubmit)}
            />
          </div>
        </section>
      </form>
    </>
  );
};

export default List;
