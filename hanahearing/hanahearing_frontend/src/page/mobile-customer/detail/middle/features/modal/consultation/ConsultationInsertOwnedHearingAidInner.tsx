import Modal from 'react-bootstrap/Modal';
import { useModal } from '../../../../../../../common/hooks/useModal';
import React, { useEffect } from 'react';
import ProductSelectInner from '../../../../../../../common/component/modal/common/ProductSelectInner';
import { useForm } from 'react-hook-form';
import {
  CustomerMiddleCardOwnedHearingAidInfoType,
  defaultCustomerMiddleCardOwnedHearingAidInfo,
} from '../../../interface';
import InputSelectUc from '../../../../../../../common/component/fields/select/InputSelectUc';
import InputTextareaUc from '../../../../../../../common/component/fields/textarea/InputTextareaUc';
import InputTextUc from '../../../../../../../common/component/fields/text/InputTextUc';
import usePostCustomerMiddleConsultationOwnedHearingAid from '../../../hooks/usePostCustomerMiddleConsultationOwnedHearingAid';
import { ProductManagementListElementType } from '../../../../../../product/management/interface/list';
import { useAtomValue } from 'jotai/index';
import { franchiseIdAtom } from '../../../../../../../common/state';
import { useGetProductListManufacturer } from '../../../../../../product/management/list/hooks/useGetProductListManufacturer';

interface Props {
  customerId: string;
}

export default function ConsultationInsertOwnedHearingAidInner({
  customerId,
}: Props) {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { handleModal, resetModal } = useModal();

  // 새 보청기 등록 data
  const defaultValue = {
    ...defaultCustomerMiddleCardOwnedHearingAidInfo,
    franchiseId: franchiseId,
    customerId: customerId,
  };
  const { watch, control, getValues, setValue, reset } =
    useForm<CustomerMiddleCardOwnedHearingAidInfoType>({
      defaultValues: defaultValue,
    });

  // 보조금 지원 여부 변경 시 참고 제외 나머지 값 초기화
  useEffect(() => {
    reset({
      ...defaultValue,
      side: '',
      canSubsidy: getValues('canSubsidy'),
      remarks: getValues('remarks'),
    });
  }, [watch('canSubsidy')]);

  // 제조사 변경 시 보조금 지원 여부, 참고 제외 나머지 값 초기화
  useEffect(() => {
    reset({
      ...defaultValue,
      side: '',
      manufacturer: getValues('manufacturer'),
      canSubsidy: getValues('canSubsidy'),
      remarks: getValues('remarks'),
    });
  }, [watch('manufacturer')]);

  // 상품 선택 모달
  const btnSelectProduct = () => {
    if (!watch('canSubsidy')) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '보조금 지원 여부를 선택해주세요.',
        depth: 4,
      });

      return;
    }

    if (watch('manufacturer') == '') {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '제조사를 선택해주세요.',
        depth: 4,
      });

      return;
    }

    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <ProductSelectInner
          manufacturerId={watch('manufacturer')}
          btnSelect={(data) => selectProductCallback(data)}
        />
      ),
      title: '상품 선택',
      className: 'my_modal',
      modalSize: 'xl',
      depth: 4,
    });
  };

  const selectProductCallback = (data: ProductManagementListElementType) => {
    setValue('productId', data.productData.productId);
    setValue('productDetailData', {
      productName: data.productData.productName,
      hearingAidTypeName: data.productData.hearingAidTypeName,
      hearingAidOutputList: data.productData.hearingAidOutputNameList,
      battery: data.productData.battery,
    } as any);

    resetModal(4);
  };

  // 새 보청기 등록
  const { mutate: mutatePostCustomerMiddleConsultationOwnedHearingAid } =
    usePostCustomerMiddleConsultationOwnedHearingAid();
  const btnSave = () => {
    const data = getValues();

    if (!data.canSubsidy) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '보조금 지원 여부를 선택해주세요.',
        depth: 4,
      });

      return;
    }

    if (!data.productId) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '상품을 선택해주세요.',
        depth: 4,
      });

      return;
    }

    if (!data.side || data.side === '') {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '방향을 선택해주세요.',
        depth: 4,
      });

      return;
    }

    mutatePostCustomerMiddleConsultationOwnedHearingAid(data);
  };

  // 새 보청기 등록 취소
  const btnCancel = () => resetModal(2);

  // 제조사 목록
  const { manufacturerOptionList } = useGetProductListManufacturer();

  return (
    <>
      <Modal.Body>
        <div className="table_stats">기본정보</div>
        <div className="table_scroll">
          <table className="table table-bordered my_table mw-unset">
            <colgroup>
              <col style={{ width: '150px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>
                  보조금 지원 여부<span className="required">*</span>
                </th>
                <td className="p-4px">
                  <InputSelectUc control={control} name={'canSubsidy'}>
                    <option value={''} hidden selected>
                      선택
                    </option>
                    <option value="true">지원</option>
                    <option value="false">미지원</option>
                  </InputSelectUc>
                </td>
              </tr>
              <tr>
                <th>
                  제조사<span className="required">*</span>
                </th>
                <td className="p-4px">
                  <InputSelectUc
                    control={control}
                    name={'manufacturer'}
                    disabled={watch('canSubsidy') == null}
                  >
                    <option value={''} hidden selected>
                      선택
                    </option>
                    {/*{watch('canSubsidy') === 'true' && (*/}
                    {/*  <>*/}
                    {/*    /!* 보조금 대상 *!/*/}
                    {/*    <option value="Beltone">Beltone</option>*/}
                    {/*    <option value="Oticon">Oticon</option>*/}
                    {/*    <option value="Phonak">Phonak</option>*/}
                    {/*    <option value="Signia">Signia</option>*/}
                    {/*    <option value="Starkey">Starkey</option>*/}
                    {/*    <option value="Unitron">Unitron</option>*/}
                    {/*    <option value="Widex">Widex</option>*/}
                    {/*  </>*/}
                    {/*)}*/}
                    {/*{watch('canSubsidy') === 'false' && (*/}
                    {/*  <>*/}
                    {/*    /!* 보조금 대상 아님 *!/*/}
                    {/*    <option value="AM">AM</option>*/}
                    {/*    <option value="Arc">Arc</option>*/}
                    {/*    <option value="Audina">Audina</option>*/}
                    {/*    <option value="Beltone">Beltone</option>*/}
                    {/*    <option value="Bernafon">Bernafon</option>*/}
                    {/*    <option value="Danavox">Danavox</option>*/}
                    {/*    <option value="Ebada">Ebada</option>*/}
                    {/*    <option value="Hoerman">Hoerman</option>*/}
                    {/*    <option value="Intrigue">Intrigue</option>*/}
                    {/*    <option value="Oticon">Oticon</option>*/}
                    {/*    <option value="Phonak">Phonak</option>*/}
                    {/*    <option value="Rexton">Rexton</option>*/}
                    {/*    <option value="Signia">Signia</option>*/}
                    {/*    <option value="Starkey">Starkey</option>*/}
                    {/*    <option value="Unitron">Unitron</option>*/}
                    {/*    <option value="Widex">Widex</option>*/}
                    {/*    <option value="금강">금강</option>*/}
                    {/*    <option value="동산">동산</option>*/}
                    {/*    <option value="딜라이트">딜라이트</option>*/}
                    {/*    <option value="복음">복음</option>*/}
                    {/*    <option value="소리샘">소리샘</option>*/}
                    {/*    <option value="스타키">스타키</option>*/}
                    {/*    <option value="조은소리">조은소리</option>*/}
                    {/*  </>*/}
                    {/*)}*/}
                    {/*TODO: 제조사 보조금 지원 여부에 따라 구분*/}
                    {manufacturerOptionList.map((item) => item)}
                  </InputSelectUc>
                </td>
              </tr>
              <tr>
                <th>
                  모델명<span className="required">*</span>
                </th>
                <td className="p-4px">
                  <div className="d-flex">
                    <InputTextUc
                      control={control}
                      name={'productDetailData.productName'}
                      disabled
                    />
                    <button
                      className="btn btn-success color-2 w-80px ms-5px"
                      onClick={btnSelectProduct}
                    >
                      상품선택
                    </button>
                  </div>
                </td>
              </tr>
              <tr>
                <th>시리얼번호</th>
                <td className="p-4px">
                  <InputTextUc control={control} name={'serialNumber'} />
                </td>
              </tr>
              <tr>
                <th>
                  형태/방향<span className="required">*</span>
                </th>
                <td className="p-4px">
                  <div className="d-flex gap-5px">
                    <InputTextUc
                      control={control}
                      name={'productDetailData.hearingAidTypeName'}
                      disabled
                    />
                    <InputSelectUc control={control} name={'side'}>
                      <option value={''} hidden selected>
                        선택
                      </option>
                      <option value={'Lt'}>Lt</option>
                      <option value={'Rt'}>Rt</option>
                    </InputSelectUc>
                  </div>
                </td>
              </tr>
              <tr>
                <th>출력/배터리</th>
                <td className="p-4px">
                  <div className="d-flex gap-5px">
                    <InputTextUc
                      control={control}
                      name={'productDetailData.hearingAidOutputList'}
                      disabled
                    />
                    <InputTextUc
                      control={control}
                      name={'productDetailData.battery'}
                      disabled
                    />
                  </div>
                </td>
              </tr>
              <tr className="h-85px">
                <th>참고</th>
                <td className="p-4px">
                  <InputTextareaUc
                    className={'h-78px'}
                    control={control}
                    name={'remarks'}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary color-3 btn_sm w-60px"
          onClick={btnSave}
        >
          저장
        </button>
        <button
          className="btn btn-light color-4 btn_sm w-60px ms-5px"
          onClick={btnCancel}
        >
          취소
        </button>
      </Modal.Footer>
    </>
  );
}
