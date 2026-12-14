import { useFormContext } from 'react-hook-form';
import InputTextUc from '../../../../../common/component/fields/text/InputTextUc';
import InputSelectUc from '../../../../../common/component/fields/select/InputSelectUc';
import {
  defaultProductManagementCreateFile,
  ProductManagementCreateFileType,
  ProductManagementModifyType,
} from '../../interface/create';
import { useGetProductListType } from '../../list/hooks/useGetProductListType';
import { useGetProductListOutput } from '../../list/hooks/useGetProductListOutput';
import React, { useEffect } from 'react';
import useFileUploaderButtonInList from '../../../../../common/component/file/useFileUploaderButtonInList';
import { useProductDetailHearingAidTypeKor } from '../../detail/hooks/useProductDetailHearingAidTypeKor';
import { useProductDetailChargingType } from '../../detail/hooks/useProductDetailChargingType';
import { useProductDetailFileType } from '../../detail/hooks/useProductDetailFileType';
import EditorUc from '../../../../../common/component/editor/EditorUc';
import { useGetProductListBattery } from '../../list/hooks/useGetProductListBattery';

interface Props {
  btnSave: () => any;
  btnCancel: () => any;
}

export default function Detail({ btnSave, btnCancel }: Props) {
  const { control, getValues, setValue, watch } =
    useFormContext<ProductManagementModifyType>();

  const watchCreateParam = watch();

  // 형태 셀렉트 옵션
  const { typeOptionList } = useGetProductListType(
    String(watchCreateParam.manufacturerId) || '',
    '',
    true,
    '선택',
  );

  // 출력 셀렉트 옵션
  const { outputOptionList, outputList } = useGetProductListOutput(
    String(watchCreateParam.manufacturerId) || '',
    '',
    true,
    '선택',
  );

  // 종류 셀렉트 옵션
  const { hearingAidTypeKorOptionList } = useProductDetailHearingAidTypeKor();

  // 배터리 셀렉트 옵션
  const { batteryOptionList, batteryList } = useGetProductListBattery(
    String(watch('manufacturerId') ?? ''),
    '',
    true,
  );

  // 충전타입 셀렉트 옵션
  const { chargingTypeOptionList } = useProductDetailChargingType();

  // 첨부파일 구분 셀렉트 옵션
  const { fileTypeOptionList } = useProductDetailFileType();

  // 첨부파일 업로더
  const { Uploader, files, addFile, removeFile, setFiles } =
    useFileUploaderButtonInList();

  // 첨부파일 행 추가 버튼
  const btnAddFileRow = () => {
    const list: ProductManagementCreateFileType[] = [
      ...getValues('fileMetaJson'),
      defaultProductManagementCreateFile,
    ];

    setValue('fileMetaJson', list);
    addFile();
  };

  // 첨부파일 행 삭제 버튼
  const btnDeleteFileRow = (idx: number) => {
    const list = getValues('fileMetaJson').filter((_, i) => i !== idx);

    setValue('fileMetaJson', list);
    removeFile(idx);
  };

  // 첨부파일 추가 시 입력 데이터의 첨부파일 데이터 동기화
  useEffect(() => {
    setValue('files', files);
  }, [files]);

  useEffect(() => {
    if (watchCreateParam.categoryId != 1) {
      setValue('standardName', null);
      setValue('warrantyPeriod', null);
      setValue('hearingAidType', null);
      setValue('hearingAidTypeKor', null);
      setValue('chargingType', null);
      setValue('hearingAidOutput', null);
      setValue('hearingAidOutputList', []);
      setValue('battery', null);
      setValue('description', null);
      setValue('spec', null);
      setValue('files', []);
      setValue('fileMetaJson', []);
      setFiles([]);
    }
  }, [watchCreateParam.categoryId]);

  // 출력 선택 시 리스트에 세팅
  useEffect(() => {
    if (
      watchCreateParam.currentOutput &&
      watchCreateParam.currentOutput !== ''
    ) {
      setValue('hearingAidOutputList', [
        ...(watchCreateParam.hearingAidOutputList ?? []),
        watchCreateParam.currentOutput,
      ]);
      setValue('currentOutput', '');
    }
  }, [watchCreateParam.currentOutput]);

  // 선택된 출력 삭제
  const deleteOutput = (idx: number) => {
    const list = (watchCreateParam.hearingAidOutputList ?? []).filter(
      (_, idx2) => idx !== idx2,
    );

    setValue('hearingAidOutputList', list);
  };

  return (
    <>
      {watchCreateParam.categoryId == 1 && (
        <div className="card mycard mb-20px">
          <div className="card-body">
            <div className="d-flex align-items-start justify-content-between mb-20px">
              <h3 className="card_heading">상세정보</h3>
            </div>

            <div className="table_scroll">
              <table className="table table-bordered my_table table_detail">
                <colgroup>
                  <col style={{ width: '200px' }} />
                  <col style={{ width: '20.83%' }} />
                  <col style={{ width: '200px' }} />
                  <col style={{ width: '20.83%' }} />
                  <col style={{ width: '200px' }} />
                  <col style={{ width: '20.83%' }} />
                </colgroup>
                <tbody>
                  <tr>
                    <th>상품 표준명</th>
                    <td className="px-6px">
                      <InputTextUc control={control} name={'standardName'} />
                    </td>
                    <th>상품단위</th>
                    <td className="px-6px">
                      <InputTextUc control={control} name={'productUnit'} />
                    </td>
                    <th>보증 기간</th>
                    <td className="px-6px">
                      <InputTextUc
                        control={control}
                        name={'warrantyPeriod'}
                        type="number"
                        min="0"
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>형태</th>
                    <td className="px-6px">
                      <InputSelectUc control={control} name={'hearingAidType'}>
                        {typeOptionList.map((option) => option)}
                      </InputSelectUc>
                    </td>
                    <th>종류</th>
                    <td className="px-6px">
                      <InputSelectUc
                        control={control}
                        name={'hearingAidTypeKor'}
                      >
                        {hearingAidTypeKorOptionList.map((option) => option)}
                      </InputSelectUc>
                    </td>
                    <th>충전 타입</th>
                    <td className="px-6px">
                      <InputSelectUc control={control} name={'chargingType'}>
                        {chargingTypeOptionList.map((option) => option)}
                      </InputSelectUc>
                    </td>
                  </tr>
                  <tr>
                    <th>출력</th>
                    <td className="px-6px">
                      <InputSelectUc control={control} name={'currentOutput'}>
                        {outputOptionList.map((option) => option)}
                      </InputSelectUc>
                    </td>
                    <td className="px-6px" colSpan={2}>
                      <div className="tokens_outer">
                        <ul className="tokens_list">
                          {watchCreateParam.hearingAidOutputList?.map(
                            (el, idx) => (
                              <li>
                                <div>
                                  {
                                    outputList?.find(
                                      (o: any) => o.hearingAidOutputId == el,
                                    )?.hearingAidOutput
                                  }
                                </div>
                                <button
                                  className="btn btn-default p-0"
                                  onClick={() => deleteOutput(idx)}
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
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    </td>
                    <th>배터리 종류</th>
                    <td className="px-6px">
                      <InputSelectUc control={control} name={'battery'}>
                        {batteryOptionList.map((option) => option)}
                      </InputSelectUc>
                    </td>
                  </tr>
                  <tr className="h-83px">
                    <th>상품 설명</th>
                    <td colSpan={5} className="px-6px">
                      <EditorUc
                        control={control}
                        name={'description'}
                        content={getValues('description')}
                      />
                    </td>
                  </tr>
                  <tr className="h-150px">
                    <th>상세스펙</th>
                    <td colSpan={5} className="px-6px">
                      <EditorUc
                        control={control}
                        name={'spec'}
                        content={getValues('spec')}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>
                      메뉴얼/카달로그/펌웨어/
                      <br />
                      실행(설치)파일/등록필증
                    </th>
                    <td
                      colSpan={5}
                      className="px-6px"
                      style={{ verticalAlign: 'top' }}
                    >
                      <div className="table_scroll mt-10px mt-10px">
                        <table className="table table-bordered my_table m-0">
                          <colgroup>
                            <col style={{ width: '14.5%' }} />
                            <col style={{ width: '49.6%' }} />
                            <col style={{ width: '21.37%' }} />
                            <col />
                          </colgroup>
                          <thead>
                            <tr>
                              <th className="text-center">구분</th>
                              <th className="text-center">내용</th>
                              <th className="text-center">첨부파일</th>
                              <th className="text-center">추가</th>
                            </tr>
                          </thead>
                          <tbody>
                            {watchCreateParam.fileMetaJson &&
                            watchCreateParam.fileMetaJson?.filter(
                              (f) => f.fileType !== 'THUMBNAIL',
                            ).length !== 0 ? (
                              watchCreateParam.fileMetaJson
                                .filter((f) => f.fileType !== 'THUMBNAIL')
                                .map((_, idx) => (
                                  <tr>
                                    <td className="px-6px">
                                      <InputSelectUc
                                        control={control}
                                        name={`fileMetaJson.${idx}.fileType`}
                                      >
                                        {fileTypeOptionList.map(
                                          (option) => option,
                                        )}
                                      </InputSelectUc>
                                    </td>
                                    <td className="px-6px">
                                      <InputTextUc
                                        control={control}
                                        name={`fileMetaJson.${idx}.description`}
                                      />
                                    </td>
                                    <td className="px-6px">
                                      <Uploader index={idx} />
                                    </td>
                                    <td className="text-center">
                                      <div className="d-flex w-100 justify-content-center">
                                        {!watchCreateParam.fileMetaJson?.at(
                                          idx + 1,
                                        ) && (
                                          <button
                                            className="btn btn-light color-3 w-54px btn_xs"
                                            onClick={btnAddFileRow}
                                          >
                                            추가
                                          </button>
                                        )}
                                        <button
                                          className="btn btn-danger w-54px btn_xs ms-1"
                                          onClick={() => btnDeleteFileRow(idx)}
                                        >
                                          삭제
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                ))
                            ) : (
                              <tr>
                                <td colSpan={4}>
                                  <div className="d-flex align-items-center justify-content-center w-100">
                                    <button
                                      className="btn btn-light color-3 w-54px btn_xs"
                                      onClick={btnAddFileRow}
                                    >
                                      추가
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      <div className="row">
        <div className="col-12 d-flex align-items-center justify-content-end">
          <button
            className="btn btn-primary color-3 w-90px btn_md"
            onClick={btnSave}
          >
            저장
          </button>
          <button
            className="btn btn-light color-4 w-90px btn_md ms-5px"
            onClick={btnCancel}
          >
            취소
          </button>
        </div>
      </div>
    </>
  );
}
