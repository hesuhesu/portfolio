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
  isCreate: boolean;
  toggleCreate: () => any;
  btnCreate: (data: ProductCategoryEditType) => any;
}

export default function RightCreate({
  productCategoryDetail,
  currentNode,
  isCreate,
  toggleCreate,
  btnCreate,
}: Props) {
  const form = useForm<ProductCategoryEditType>({
    defaultValues: defaultProductCategoryEdit,
  });
  const control = form.control;

  useEffect(() => {
    if (currentNode && productCategoryDetail && isCreate) {
      let value: ProductCategoryEditType = defaultProductCategoryEdit;

      if (currentNode.mainType === 'main') {
        value = {
          ...defaultProductCategoryEdit,
          parentCategoryId: productCategoryDetail.parentCategoryId,
          parentCategoryName:
            currentNode.type === 'platform'
              ? '플랫폼별 분류'
              : currentNode.type === 'type'
                ? '타입별 분류'
                : currentNode.type === 'output'
                  ? '출력별 분류'
                  : currentNode.type === 'battery'
                    ? '배터리별 분류'
                    : productCategoryDetail.parentCategoryName,
        };
      } else if (currentNode.type === 'manufacturer') {
        if (
          currentNode.mainType === 'platform' ||
          currentNode.mainType === 'type' ||
          currentNode.mainType === 'output' ||
          currentNode.mainType === 'battery'
        ) {
          value = {
            ...defaultProductCategoryEdit,
            manufacturerId: Number(currentNode.id),
            parentCategoryId: Number(currentNode.id),
            parentCategoryName: currentNode.name,
          };
        }
      }

      form.reset(value);
    }
  }, [productCategoryDetail, isCreate]);

  // 대표이미지 업로더
  const { Uploader, files } = useFileUploaderDnd({
    fileDomain: 'manufacturer',
    fileList: [],
    multiple: false,
    accept: 'image/*',
  });

  // 대표이미지 추가 시 입력 데이터의 대표이미지 데이터 동기화
  useEffect(() => {
    const f = files.at(0);
    if (f) {
      form.setValue('logo', f);
      form.setValue('logoFile', {
        fileKey: '',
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
            {currentNode?.mainType === 'main'
              ? '제조사 정보 추가'
              : currentNode?.mainType === 'platform'
                ? '플랫폼 정보 추가'
                : currentNode?.mainType === 'output'
                  ? '출력 정보 추가'
                  : currentNode?.mainType === 'type'
                    ? '타입 정보 추가'
                    : currentNode?.mainType === 'battery'
                      ? '배터리 정보 추가'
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
                    {currentNode && currentNode.mainType === 'main' && (
                      <InputTextUc
                        control={control}
                        name={'manufacturerName'}
                      />
                    )}
                    {currentNode && currentNode.type === 'manufacturer' && (
                      <>
                        {currentNode.mainType === 'platform' && (
                          <InputTextUc
                            control={control}
                            name={'platformName'}
                          />
                        )}
                        {currentNode.mainType === 'type' && (
                          <InputTextUc control={control} name={'typeValue'} />
                        )}
                        {currentNode.mainType === 'output' && (
                          <InputTextUc control={control} name={'outputValue'} />
                        )}
                        {currentNode.mainType === 'battery' && (
                          <InputTextUc
                            control={control}
                            name={'batteryValue'}
                          />
                        )}
                      </>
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
                    {currentNode?.mainType === 'main' ? (
                      <input
                        type={'text'}
                        className={'form-control'}
                        value={
                          currentNode?.type === 'platform'
                            ? '플랫폼별 분류'
                            : currentNode?.type === 'type'
                              ? '타입별 분류'
                              : currentNode?.type === 'output'
                                ? '출력별 분류'
                                : currentNode?.type === 'battery'
                                  ? '배터리별 분류'
                                  : ''
                        }
                        disabled
                      />
                    ) : (
                      <InputTextUc
                        control={control}
                        name={'parentCategoryName'}
                        disabled
                      />
                    )}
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
                {currentNode?.mainType === 'main' && (
                  <tr>
                    <th rowSpan={4}>대표이미지</th>
                    <td className="px-6px">
                      <Uploader />
                    </td>
                  </tr>
                )}
                {currentNode?.mainType === 'platform' && (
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
                onClick={() => btnCreate(form.getValues())}
              >
                저장
              </button>
              <button
                className="btn btn-light color-4 w-90px btn_md ms-5px"
                onClick={toggleCreate}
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
