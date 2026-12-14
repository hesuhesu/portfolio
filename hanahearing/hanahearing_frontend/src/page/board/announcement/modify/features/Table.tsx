import { useFormContext } from 'react-hook-form';
import { GetBoardNoticeNoticesIdForm } from '../../interface';
import { formattedYMDHMS } from '../../../../../common/utils/formatDay';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom, jwtInfo } from '../../../../../common/state';
import { useEffect, useRef, useState } from 'react';
import EditorUc from '../../../../../common/component/editor/EditorUc';
import { NOTICE_CATEGORY_OPTIONS } from '../../constants/noticeCategoryOptions';
import {
  NOTICE_TARGET_BRAND_OPTIONS,
  NOTICE_TARGET_BRAND_OPTIONS_DIRECT,
  isDirectFranchiseCode,
  labelForNoticeTargetBrand,
  resolveFranchiseNoticeTargetBrand,
} from '../../constants/noticeTargetBrandOptions';
import { useGetFranchiseUserIdFranchise } from '../../../../franchise/main/hooks/useGetFranchiseUserIdFranchise';

const Table = ({
  getBoardNoticeNoticesId,
}: {
  getBoardNoticeNoticesId: GetBoardNoticeNoticesIdForm;
}) => {
  const { register, getValues, watch, setValue, control } = useFormContext();
  const [commonFiles, setCommonFiles] = useState(
    getBoardNoticeNoticesId?.commonFilesList ?? [],
  );
  const [deletedFileKeys, setDeletedFileKeys] = useState<string[]>([]);
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const isHeadquarters = jwt?.role === '1';
  const { data: userFranchises } = useGetFranchiseUserIdFranchise(
    Number(jwt?.userId),
  );
  const selectedFranchise = (
    userFranchises as
      | {
          franchiseId: number;
          franchiseBrand?: string;
          franchiseCode?: string;
        }[]
      | undefined
  )?.find((item) => item.franchiseId === franchiseId);
  const franchiseBrand = selectedFranchise?.franchiseBrand;
  const isDirectFranchise = isDirectFranchiseCode(
    selectedFranchise?.franchiseCode,
  );
  const franchiseTargetBrand =
    resolveFranchiseNoticeTargetBrand(franchiseBrand);

  // 가맹·직원: 직원 제외 불가. 일반 가맹만 대상 브랜드 고정(직영은 폼 값 유지)
  useEffect(() => {
    if (!isHeadquarters) {
      setValue('excludeStaff', 'false');
      if (!isDirectFranchise) {
        setValue('targetBrand', franchiseTargetBrand);
      }
    }
  }, [isHeadquarters, isDirectFranchise, franchiseTargetBrand, setValue]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const fileList = watch('fileList') || [];

  const handleUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click(); // 숨겨진 파일 선택창 열기
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      const currentFiles = getValues('fileList') || [];

      const filteredFiles = selectedFiles.filter((newFile) => {
        return !currentFiles.some(
          (file: File) =>
            file.name === newFile.name &&
            file.size === newFile.size &&
            file.lastModified === newFile.lastModified,
        );
      });

      setValue('fileList', [...currentFiles, ...filteredFiles]);
      e.target.value = '';
    }
  };

  const handleFileDelete = (index: number) => {
    const updatedFiles = fileList.filter((_: any, i: number) => i !== index);
    setValue('fileList', updatedFiles);
  };

  useEffect(() => {
    setValue('deleteFileKeyList', deletedFileKeys);
  }, [deletedFileKeys, setValue]);

  const handleDeleteCommonFile = (index: number) => {
    const fileToDelete = commonFiles[index];
    if (fileToDelete?.fileKey) {
      setDeletedFileKeys((prev) => [...prev, fileToDelete.fileKey]);
    }
    setCommonFiles((prev) => prev.filter((_, i) => i !== index));
  };
  useEffect(() => {
    setCommonFiles(getBoardNoticeNoticesId?.commonFilesList ?? []);
    setDeletedFileKeys([]);
    setValue('deleteFileKeyList', []);
  }, []);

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
              <td className="px-5px" colSpan={3}>
                <input className="form-control" {...register('title')} />
              </td>
            </tr>
            <tr>
              <th>가맹점 직원 제외</th>
              <td className="px-5px" colSpan={3}>
                {isHeadquarters ? (
                  <div className="d-flex gap-3">
                    <div className="form-check">
                      <input
                        type="radio"
                        className="form-check-input"
                        id="excludeStaffTrue"
                        value="true"
                        {...register('excludeStaff')}
                      />
                      <label
                        className="form-check-label"
                        htmlFor="excludeStaffTrue"
                      >
                        제외
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        type="radio"
                        className="form-check-input"
                        id="excludeStaffFalse"
                        value="false"
                        {...register('excludeStaff')}
                      />
                      <label
                        className="form-check-label"
                        htmlFor="excludeStaffFalse"
                      >
                        포함
                      </label>
                    </div>
                  </div>
                ) : (
                  <div className="form-check">
                    <input
                      type="radio"
                      className="form-check-input"
                      id="excludeStaffModifyIncludeOnly"
                      value="false"
                      defaultChecked
                      disabled
                    />
                    <label
                      className="form-check-label"
                      htmlFor="excludeStaffModifyIncludeOnly"
                    >
                      포함
                    </label>
                  </div>
                )}
              </td>
            </tr>
            <tr>
              <th>
                대상 가맹구분<span className="required">*</span>
              </th>
              <td className="px-5px" colSpan={3}>
                {isHeadquarters ? (
                  <div className="d-flex gap-3">
                    {NOTICE_TARGET_BRAND_OPTIONS.map((o) => (
                      <div className="form-check" key={o.value}>
                        <input
                          type="radio"
                          className="form-check-input"
                          id={`targetBrandModify_${o.value}`}
                          value={o.value}
                          {...register('targetBrand')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`targetBrandModify_${o.value}`}
                        >
                          {o.label}
                        </label>
                      </div>
                    ))}
                  </div>
                ) : isDirectFranchise ? (
                  <div className="d-flex gap-3">
                    {NOTICE_TARGET_BRAND_OPTIONS_DIRECT.map((o) => (
                      <div className="form-check" key={o.value}>
                        <input
                          type="radio"
                          className="form-check-input"
                          id={`targetBrandModify_direct_${o.value}`}
                          value={o.value}
                          {...register('targetBrand')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`targetBrandModify_direct_${o.value}`}
                        >
                          {o.label}
                        </label>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="form-check">
                    <input
                      type="radio"
                      className="form-check-input"
                      id="targetBrandModifyFranchiseOwnOnly"
                      value={franchiseTargetBrand}
                      checked
                      disabled
                      readOnly
                    />
                    <label
                      className="form-check-label"
                      htmlFor="targetBrandModifyFranchiseOwnOnly"
                    >
                      {labelForNoticeTargetBrand(franchiseTargetBrand)}
                    </label>
                  </div>
                )}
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
              <th>작성일시</th>
              <td className="px-5px">
                <input
                  className="form-control"
                  value={formattedYMDHMS(getValues('createdAt'))}
                  disabled
                />
              </td>
            </tr>
            <tr>
              <th>
                구분<span className="required">*</span>
              </th>
              <td className="px-5px" colSpan={3}>
                <select className="form-select" {...register('category')}>
                  <option value="">선택</option>
                  {NOTICE_CATEGORY_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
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
              <td
                colSpan={3}
                className="px-5px"
                // style={{
                //   display: 'flex',
                //   alignItems: 'center',
                //   marginTop: '2px',
                // }}
              >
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
                    {commonFiles.map((file, index) => (
                      <div key={index} className="d-flex align-items-center">
                        <span>{file.fileOrgName}</span>
                        <button
                          className="btn btn-default p-0"
                          onClick={() => handleDeleteCommonFile(index)}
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
                    {fileList.map((file: File, index: number) => (
                      <div
                        key={`uploaded-${index}`}
                        className="d-flex align-items-center"
                      >
                        <span className="nav-link">{file.name}</span>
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
