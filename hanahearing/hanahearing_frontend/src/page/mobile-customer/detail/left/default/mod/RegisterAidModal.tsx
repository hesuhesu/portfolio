import { Modal } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  defaultPostCustomerCustomerHearingAidApiForm,
  PostCustomerCustomerHearingAidApiForm,
} from '../interface';
import { useModal } from '../../../../../../common/hooks/useModal';
import { ProductManagementListElementType } from '../../../../../product/management/interface/list';
import ProductSelectInner from '../../../../../../common/component/modal/common/ProductSelectInner';
import { usePostCustomerCustomerHearingAid } from '../hooks/usePostCustomerCustomerHearingAid';
import { useGetProductListManufacturer } from '../../../../../product/management/list/hooks/useGetProductListManufacturer';

const RegisterAidModal = ({
  useFlag,
  customerId,
}: {
  useFlag: boolean;
  customerId: number;
}) => {
  const { handleModal, resetModal } = useModal();
  const [manufacturerId, setManufacturerId] = useState<number | null>(null);
  const [selectProduct, setSelectProduct] =
    useState<ProductManagementListElementType | null>(null);
  const { register, handleSubmit, setValue } =
    useForm<PostCustomerCustomerHearingAidApiForm>({
      defaultValues: {
        ...defaultPostCustomerCustomerHearingAidApiForm,
        useFlag: useFlag,
        customerId: customerId,
      },
    });
  const { manufacturerList: getProductManufacturerProductCategoryId } =
    useGetProductListManufacturer();
  const { mutate: postCustomerCustomerHearingAid } =
    usePostCustomerCustomerHearingAid(); // 보청기 등록 API

  useEffect(() => {
    if (!getProductManufacturerProductCategoryId) return;
    setManufacturerId(
      getProductManufacturerProductCategoryId[0]?.manufacturerId || null,
    );
  }, [getProductManufacturerProductCategoryId]);

  useEffect(() => {
    if (selectProduct) {
      // 상품이 선택되었을 때, 선택된 상품의 제조사 ID를 설정합니다.
      setValue('productId', selectProduct?.productData?.productId);
      setValue(
        'fullName',
        selectProduct?.productData?.productName ?? undefined,
      );
    }
  }, [selectProduct]);

  const handleSelectModal = (data: ProductManagementListElementType) => {
    // 상품 최종 선택
    handleModal({
      isOpen: true,
      title: '상품 선택',
      modalSize: 'md',
      contents: '정말로 해당 상품을 선택하시겠습니까?',
      type: 'warning',
      depth: 3,
      callback: () => {
        setSelectProduct(data);
        resetModal(3);
        resetModal(2);
      },
    });
  };
  const handleSelectProductModal = () => {
    // 상품 선택 모달
    handleModal({
      type: '', // Add the required type property, adjust value as needed
      isOpen: true,
      contents: (
        <ProductSelectInner
          manufacturerId={String(manufacturerId)}
          btnSelect={(data) => handleSelectModal(data)}
          categoryId="1"
        />
      ),
      title: '상품 선택',
      className: 'my_modal',
      modalSize: 'xl',
      depth: 2,
    });
  };

  const onSubmit = (data: PostCustomerCustomerHearingAidApiForm) => {
    if (selectProduct === null) {
      handleModal({
        isOpen: true,
        title: '상품 미선택',
        contents: '상품을 선택하지 않았습니다. 다시 입력해주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    }

    // You can now use both form data and selected product data here
    // For example, you might want to combine them before sending to API

    handleModal({
      isOpen: true,
      title: '보청기 등록',
      contents: '보청기를 등록하시겠습니까?',
      type: 'warning',
      callback: () => {
        console.log('Form Data:', data);
        console.log('Selected Product:', selectProduct);
        postCustomerCustomerHearingAid(data);
        resetModal(2);
      },
    });
  };

  const handleClose = () => resetModal(1);

  return (
    <>
      {/* md * */}
      {/** my_modal */}

      <Modal.Header closeButton>
        <Modal.Title>새 보청기 등록</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="table_stats">기본정보</div>
        <div className="table_scroll">
          <table className="table table-bordered my_table mw-unset">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>보조금 지원 여부</th>
                <td className="p-4px">
                  <select className="form-select" {...register('canSubsidy')}>
                    <option value={'true'}>지원</option>
                    <option value={'false'}>미지원</option>
                  </select>
                </td>
              </tr>
              <tr>
                <th>제조사</th>
                <td className="p-4px">
                  <select
                    className="form-select"
                    onChange={(e) => setManufacturerId(Number(e.target.value))}
                  >
                    {getProductManufacturerProductCategoryId?.map(
                      (item: any) => (
                        <option
                          key={item.manufacturerId}
                          value={item.manufacturerId}
                        >
                          {item.manufacturerName}
                        </option>
                      ),
                    )}
                  </select>
                </td>
              </tr>
              <tr>
                <th>모델명</th>
                <td className="p-4px">
                  <div className="d-flex">
                    <input
                      type="text"
                      className="form-control"
                      value={selectProduct?.productData?.productName || ''}
                      disabled
                    />
                    <button
                      className="btn btn-success color-2 w-80px ms-5px"
                      onClick={handleSelectProductModal}
                    >
                      상품선택
                    </button>
                  </div>
                </td>
              </tr>
              <tr>
                <th>시리얼번호</th>
                <td className="p-4px">
                  <div className="d-flex">
                    <input
                      type="text"
                      className="form-control"
                      {...register('serialNumber')}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <th>형태/방향</th>
                <td className="p-4px">
                  <div className="d-flex gap-5px">
                    <input
                      type="text"
                      className="form-control"
                      value={
                        selectProduct?.productData?.hearingAidTypeKorName || ''
                      }
                      disabled
                    />
                    <select className="form-select" {...register('side')}>
                      <option value="Lt">왼쪽</option>
                      <option value="Rt">오른쪽</option>
                    </select>
                  </div>
                </td>
              </tr>
              <tr>
                <th>출력/배터리</th>
                <td className="p-4px">
                  <div className="d-flex gap-5px">
                    <input
                      type="text"
                      className="form-control"
                      value={
                        selectProduct?.productData?.hearingAidOutputNameList?.join(
                          ',',
                        ) || ''
                      }
                      disabled
                    />
                    <input
                      type="text"
                      className="form-control"
                      value={selectProduct?.productData?.battery || ''}
                      disabled
                    />
                    {/* <select className="form-select">
                      <option value="Lf">왼쪽</option>
                      <option value="Rt">오른쪽</option>
                    </select> */}
                  </div>
                </td>
              </tr>
              <tr className="h-85px">
                <th>참고</th>
                <td className="p-4px">
                  <textarea
                    className="form-control h-78px"
                    {...register('remarks')}
                  ></textarea>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary color-3 btn_sm w-60px"
          onClick={handleSubmit(onSubmit)}
        >
          저장
        </button>
        <button
          className="btn btn-light color-4 btn_sm w-60px ms-5px"
          onClick={handleClose}
        >
          취소
        </button>
      </Modal.Footer>
    </>
  );
};

export default RegisterAidModal;
