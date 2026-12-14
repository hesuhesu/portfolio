import { useFormContext } from 'react-hook-form';
import { PostBoardResourceApiForm } from '../../interface';
import { useRef, useState } from 'react';
import { jwtInfo } from '../../../../../common/state';
import { useAtomValue } from 'jotai';
import EditorUc from '../../../../../common/component/editor/EditorUc';

const Table = () => {
  const jwt = useAtomValue(jwtInfo);
  const { register, setValue, watch, control } =
    useFormContext<PostBoardResourceApiForm>();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const handleUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click(); // 숨겨진 파일 선택창 열기
    }
  };

  const fileList = watch('fileList') || [];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setValue('fileList', [...fileList, ...selectedFiles]);
    }
  };

  const handleFileDelete = (index: number) => {
    const updatedFiles = fileList.filter((_, i) => i !== index);
    setValue('fileList', updatedFiles);
  };

  const handleDownload = (file: File) => {
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="table_scroll mt-20px">
        <table className="table table-bordered my_table">
          <colgroup>
            <col style={{ width: '200px' }} />
            <col style={{ width: '37.5%' }} />
            <col style={{ width: '200px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr>
              <th>
                제목<span className="required">*</span>
              </th>
              <td className="px-5px">
                <input className="form-control" {...register('title')} />
              </td>
            </tr>
            <tr>
              <th>작성자</th>
              <td className="px-5px">
                <input
                  className="form-control"
                  placeholder={jwt?.name}
                  disabled
                />
              </td>
              <th>작성일자</th>
              <td className="px-5px">
                <input
                  className="form-control"
                  placeholder="자동으로 작성일자가 기입됩니다."
                  disabled
                />
              </td>
            </tr>
            <tr className="h-340px">
              <th>
                내용<span className="required">*</span>
              </th>
              <td className="valign-top py-5px px-5px" colSpan={3}>
                <EditorUc
                  control={control}
                  name={'content'}
                  content={watch('content')}
                  height={340}
                  enableImage={true}
                />
              </td>
            </tr>
            <tr>
              <th>첨부파일</th>
              <td colSpan={3} className="px-5px">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginTop: '2px',
                    flexWrap: 'wrap',
                  }}
                >
                  <button
                    className="btn btn-light color-2 me-15px"
                    onClick={handleUpload}
                  >
                    첨부파일
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                    multiple
                  />
                  <div
                    className="d-flex gap-15px"
                    style={{
                      flexWrap: 'wrap',
                    }}
                  >
                    {fileList.map((file, index) => (
                      <div key={index} className="d-flex align-items-center">
                        <a
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            if (file instanceof File) {
                              handleDownload(file);
                            } else {
                              // Optionally handle string case (e.g., show alert or do nothing)
                            }
                          }}
                          className="nav-link"
                        >
                          {file instanceof File ? file.name : String(file)}
                        </a>
                        <button
                          className="btn btn-default p-0"
                          onClick={() => handleFileDelete(index)}
                        >
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/btn_del_send2.png'
                            }
                            alt=""
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Table;
