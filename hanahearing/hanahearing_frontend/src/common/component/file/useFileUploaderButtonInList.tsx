import FileUploader from './FileUploader';
import React, { useEffect, useRef, useState } from 'react';
import { z } from 'zod';
import { FileType } from '../../types/file';

/**
 * 파일 리스트 속 파일 선택 버튼
 * 행이 파일 정보(description, type, etc..)와 파일로 이루어진 파일 버튼에 사용
 * 파일 정보의 index와 파일 index 일관되게 관리 및 유지 필요
 */

export const PropsSchema = z.object({
  fileList: z.array(z.custom<File | FileType | null>()).optional(),
  className: z.string().optional(),
  accept: z.string().optional(),
  disabled: z.boolean().optional(),
});

export type Props = z.infer<typeof PropsSchema>;

export default function useFileUploaderButtonInList(props?: Props) {
  // =============== Props ===============
  let validProps: Partial<Props> = {};

  const shapedSchema = PropsSchema.shape;

  if (props) {
    for (const shapedSchemaKey in shapedSchema) {
      const key = shapedSchemaKey as keyof typeof shapedSchema;
      const fieldSchema = z.object({
        [key]: shapedSchema[key],
      });

      const result = fieldSchema.safeParse({
        [key]: props[key],
      });
      if (result.success) {
        validProps = { ...validProps, [key]: result.data[key as keyof Props] };
      }
    }
  }

  const fileList = validProps.fileList ?? [];
  const className = validProps.className ?? 'justify-content-between';
  const accept = validProps.accept;
  const disabled = validProps.disabled;

  // =============== FileUploaderButton ===============
  const ref = useRef<(HTMLInputElement | null)[]>([]);

  const [files, setFiles] = useState<(File | FileType | null)[]>([]);

  useEffect(() => {
    if (fileList.length !== 0) {
      setFiles(fileList);
    }
  }, []);

  const addFile = () => {
    setFiles([...files, null]);
  };

  const removeFile = (idx: number) => {
    const list = files.filter((_, i) => i !== idx);

    setFiles(list);
  };

  const Uploader = ({ index }: { index: number }) => {
    const selectFile = () => {
      ref.current[index]?.click();
    };

    const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const { files: targetFiles } = e.target;

      if (targetFiles) {
        const fileList = Array.from(targetFiles);

        addFileCallback(fileList);
        e.target.value = '';
      }
    };

    const addFileCallback = (fileList: File[]) => {
      const file = fileList.at(0) as File;
      const list: (File | FileType | null)[] = [];

      files.map((f, idx) => {
        if (idx === index) {
          list.push(file);
        } else {
          list.push(f);
        }
      });

      setFiles(list);
    };

    const currentFile = files.at(index);

    return (
      <>
        <FileUploader
          ref={(el: any) => (ref.current[index] = el)}
          onChange={handleChange}
          id={`file-uploader-button-${index}`}
          accept={accept}
          multiple={false}
          disabled={disabled}
        />
        <div className={`d-flex align-items-center ${className}`}>
          <span>
            {currentFile && (
              <>
                {currentFile instanceof File ? (
                  <>{currentFile.name}</>
                ) : (
                  <>{currentFile.fileOrgName}</>
                )}
              </>
            )}
          </span>
          <button
            className="btn btn-light color-2 w-90px btn_xs ms-5px"
            onClick={selectFile}
          >
            파일첨부
          </button>
        </div>
      </>
    );
  };

  return { Uploader, files, addFile, removeFile, setFiles };
}
