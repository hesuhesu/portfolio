import { TreeNodeType } from '../../../../common/component/tree/Tree';
import { useForm } from 'react-hook-form';
import {
  defaultProductCategoryEdit,
  ProductCategoryEditType,
} from '../interface';
import React, { useEffect } from 'react';
import InputTextUc from '../../../../common/component/fields/text/InputTextUc';
import useFileUploaderDnd from '../../../../common/component/file/useFileUploaderDnd';
import InputRadioUc from '../../../../common/component/fields/radio/InputRadioUc';

interface Props {
  productCategoryDetail: any | null;
  currentNode: TreeNodeType | null;
  isModify: boolean;
  toggleModify: () => any;
  btnModify: (data: ProductCategoryEditType) => any;
}

export default function RightModify({
  productCategoryDetail,
  currentNode,
  isModify,
  toggleModify,
  btnModify,
}: Props) {
  const form = useForm<ProductCategoryEditType>({
    defaultValues: defaultProductCategoryEdit,
  });
  const control = form.control;

  useEffect(() => {
    if (currentNode && productCategoryDetail && isModify) {
      let value: ProductCategoryEditType = defaultProductCategoryEdit;

      const baseValue = {
        ...defaultProductCategoryEdit,
        categoryCode: productCategoryDetail.categoryCode,
        parentCategoryId: productCategoryDetail.parentCategoryId,
        parentCategoryName: productCategoryDetail.parentCategoryName,
        createdAt: productCategoryDetail.createdAt,
        updatedAt: productCategoryDetail.updatedAt,
      };

      if (currentNode.type === 'manufacturer') {
        const parentNameMap: Record<string, string> = {
          platform: '플랫폼별 분류',
          type: '타입별 분류',
          output: '출력별 분류',
          battery: '배터리별 분류',
        };

        value = {
          ...baseValue,
          manufacturerName: productCategoryDetail.categoryName,
          parentCategoryName:
            parentNameMap[currentNode.mainType] ??
            productCategoryDetail.parentCategoryName,
          logoFile: productCategoryDetail.logoFile ?? null,
          logo: productCategoryDetail.logoFile?.fileUrl ?? null,
        };
      } else {
        const typeMap: Record<string, Partial<ProductCategoryEditType>> = {
          platform: {
            platformName: productCategoryDetail.platformName,
            manufacturerId: productCategoryDetail.parentCategoryId,
            canSubsidy: productCategoryDetail.canSubsidy,
          },
          type: {
            typeValue: productCategoryDetail.hearingAidType,
            manufacturerId: productCategoryDetail.parentCategoryId,
          },
          output: {
            outputValue: productCategoryDetail.hearingAidOutput,
            manufacturerId: productCategoryDetail.parentCategoryId,
          },
          battery: {
            batteryValue: productCategoryDetail.hearingAidBattery,
            manufacturerId: productCategoryDetail.parentCategoryId,
          },
        };

        value = {
          ...baseValue,
          ...(typeMap[currentNode.type] ?? {}),
        };
      }

      form.reset(value);
    }
  }, [productCategoryDetail, isModify]);

  // 대표이미지 업로더
  const { Uploader, files } = useFileUploaderDnd({
    fileDomain: 'manufacturer',
    fileList:
      productCategoryDetail?.logoFile && productCategoryDetail.logoFile.fileKey
        ? [productCategoryDetail.logoFile]
        : [],
    multiple: false,
    accept: 'image/*',
  });
  // 대표이미지 추가 시 입력 데이터의 대표이미지 데이터 동기화
  useEffect(() => {
    const f = files.at(0);
    if (f) {
      form.setValue('logo', f);
      form.setValue('logoFile', {
        fileKey: f instanceof File ? '' : f.fileKey,
        fileUrl: '',
        fileOrgName: f instanceof File ? f.name : f.fileOrgName,
        manufacturerId: String(form.getValues('manufacturerId') || 0),
      });
    } else {
      form.setValue('logo', null);
      form.setValue('logoFile', null);
    }
  }, [files]);

  return (
    <div className="page_right_container">
      <div className="card mycard">
        <div className="card-body">
          <h3 className="card_heading mb-20px">
            {currentNode?.type === 'manufacturer'
              ? '제조사 정보 수정'
              : currentNode?.type === 'platform'
                ? '플랫폼 정보 수정'
                : currentNode?.type === 'output'
                  ? '출력 정보 수정'
                  : currentNode?.type === 'type'
                    ? '타입 정보 수정'
                    : currentNode?.type === 'battery'
                      ? '배터리 정보 수정'
                      : ''}
          </h3>
          <div className="table_scroll mb-25px">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>분류명</th>
                  <td className="p-4px">
                    {currentNode && currentNode.type === 'manufacturer' && (
                      <InputTextUc
                        control={control}
                        name={'manufacturerName'}
                      />
                    )}
                    {currentNode && currentNode.type === 'platform' && (
                      <InputTextUc control={control} name={'platformName'} />
                    )}
                    {currentNode && currentNode.type === 'type' && (
                      <InputTextUc control={control} name={'typeValue'} />
                    )}
                    {currentNode && currentNode.type === 'output' && (
                      <InputTextUc control={control} name={'outputValue'} />
                    )}
                    {currentNode && currentNode.type === 'battery' && (
                      <InputTextUc control={control} name={'batteryValue'} />
                    )}
                  </td>
                </tr>
                <tr>
                  <th>분류코드</th>
                  <td className="p-4px">
                    <InputTextUc control={control} name={'categoryCode'} />
                  </td>
                </tr>
                <tr>
                  <th>상위분류</th>
                  <td className="p-4px">
                    <InputTextUc
                      control={control}
                      name={'parentCategoryName'}
                      disabled
                    />
                  </td>
                </tr>
                <tr>
                  <th>생성일</th>
                  <td className="p-4px">
                    <InputTextUc
                      control={control}
                      name={'createdAt'}
                      disabled
                    />
                  </td>
                </tr>
                <tr>
                  <th>수정일</th>
                  <td className="p-4px">
                    <InputTextUc
                      control={control}
                      name={'updatedAt'}
                      disabled
                    />
                  </td>
                </tr>
                {currentNode?.type === 'manufacturer' && (
                  <tr>
                    <th rowSpan={4}>대표이미지</th>
                    <td className="px-6px">
                      <Uploader />
                    </td>
                  </tr>
                )}
                {currentNode?.type === 'platform' && (
                  <tr>
                    <th>보조금 지원 여부</th>
                    <td className="px-6px">
                      <div className="d-flex gap-18px">
                        <InputRadioUc
                          control={control}
                          name={'canSubsidy'}
                          options={[
                            {
                              label: '지원',
                              id: 'canSubsidyRadio1',
                              value: true,
                              checked: !!form.watch('canSubsidy'),
                            },
                            {
                              label: '미지원',
                              id: 'canSubsidyRadio2',
                              value: false,
                              checked: !form.watch('canSubsidy'),
                            },
                          ]}
                        />
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="row mt-25px">
            <div className="col-12 d-flex align-items-center justify-content-end">
              <button
                className="btn btn-primary w-90px btn_md"
                onClick={() => btnModify(form.getValues())}
              >
                저장
              </button>
              <button
                className="btn btn-light color-4 w-90px btn_md ms-5px"
                onClick={toggleModify}
              >
                취소
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
