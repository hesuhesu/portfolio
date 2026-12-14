import { Modal } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useModal } from '../../../../../../common/hooks/useModal';
import { ProductManagementListElementType } from '../../../../../product/management/interface/list';
import ProductSelectInner from '../../../../../../common/component/modal/common/ProductSelectInner';
import { CustomerHearingAid } from '../../default/interface';
import { PostCustomerCustomerHearingAidCustomerHearingAidIdApiForm } from '../../interface';
import { usePostCustomerCustomerHearingAidCustomerHearingAidId } from '../hooks/usePostCustomerCustomerHearingAidCustomerHearingAidId';
import { useGetProductListManufacturer } from '../../../../../product/management/list/hooks/useGetProductListManufacturer';

const DetailAidModal = ({
  useFlag,
  customerId,
  item,
  readOnly = false,
}: {
  useFlag: boolean;
  customerId: number;
  item: CustomerHearingAid;
  readOnly?: boolean;
}) => {
  const { handleModal, resetModal } = useModal();
  const [manufacturerId, setManufacturerId] = useState<number | null>(null);
  const [selectProduct, setSelectProduct] =
    useState<ProductManagementListElementType | null>(null);
  const { register, handleSubmit, setValue } =
    useForm<PostCustomerCustomerHearingAidCustomerHearingAidIdApiForm>({
      defaultValues: {
        ...item,
        useFlag: useFlag,
        fullname: item?.productDetailData?.productDetailData?.productName,
        // T 보청기는 customer_hearing_aid에 canSubsidy 없음 → 상품(product) 보조금 여부 사용
        canSubsidy:
          item.canSubsidy ??
          item?.productDetailData?.productDetailData?.canSubsidy ??
          true,
      },
    });
  const { manufacturerList: getProductManufacturerProductCategoryId } =
    useGetProductListManufacturer();
  const { mutate: postCustomerCustomerHearingAidCustomerHearingAidId } =
    usePostCustomerCustomerHearingAidCustomerHearingAidId(); // 보청기 수정 API

  useEffect(() => {
    if (!item) return;
    setManufacturerId(
      item?.productDetailData?.productDetailData?.manufacturerId ?? null,
    );
  }, [item]);

  useEffect(() => {
    if (!selectProduct) return;
    setValue('productId', selectProduct?.productData?.productId ?? null);
  }, [selectProduct]);

  useEffect(() => {
    if (!getProductManufacturerProductCategoryId) return;
    if (item?.productDetailData?.productDetailData?.manufacturerId) return;
    setManufacturerId(
      getProductManufacturerProductCategoryId[0]?.manufacturerId || null,
    );
  }, [getProductManufacturerProductCategoryId]);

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

  const onSubmit = (
    data: PostCustomerCustomerHearingAidCustomerHearingAidIdApiForm,
  ) => {
    console.log('onsubmit');
    if (data?.productId === null) {
      handleModal({
        isOpen: true,
        title: '상품 미선택',
        contents: '상품을 선택하지 않았습니다. 다시 입력해주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '보청기 수정',
      contents: '보청기를 수정하시겠습니까?',
      type: 'warning',
      callback: () => {
        // console.log('data', data);
        postCustomerCustomerHearingAidCustomerHearingAidId(data);
      },
    });
  };

  const handleClose = () => resetModal(1);

  return (
    <>
      {/* md * */}
      {/** my_modal */}

      <Modal.Header closeButton>
        <Modal.Title>보청기 상세 정보</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="table_stats">
          {readOnly && `T 보청기 `}기본정보{readOnly && '(수정 X)'}
        </div>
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
                  <select
                    className="form-select"
                    {...register('canSubsidy')}
                    disabled={readOnly}
                  >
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
                    value={manufacturerId ?? ''} // <-- 초기값 바인딩
                    onChange={(e) => setManufacturerId(Number(e.target.value))}
                    disabled={readOnly}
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
                      value={
                        selectProduct?.productData?.productName ||
                        item.productDetailData?.productDetailData?.productName
                      }
                      disabled
                    />
                    <button
                      className="btn btn-success color-2 w-80px ms-5px"
                      onClick={handleSelectProductModal}
                      disabled={readOnly}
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
                      readOnly={readOnly}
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
                        selectProduct?.productData?.hearingAidTypeName ||
                        item?.productDetailData?.productDetailData
                          ?.hearingAidTypeName
                      }
                      disabled
                    />
                    <select
                      className="form-select"
                      {...register('side')}
                      disabled={readOnly}
                    >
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
                        ) ||
                        item?.productDetailData?.productDetailData?.hearingAidOutputName?.join(
                          ',',
                        )
                      }
                      disabled
                    />
                    <input
                      type="text"
                      className="form-control"
                      value={
                        selectProduct?.productData?.battery ||
                        item?.productDetailData?.productDetailData?.battery
                      }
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
                    readOnly={readOnly}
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
          onClick={() => {
            if (!readOnly) {
              handleSubmit(onSubmit)();
            } else {
              handleClose();
            }
          }}
        >
          {readOnly ? '확인' : '저장'}
        </button>
        {!readOnly && (
          <button
            className="btn btn-light color-4 btn_sm w-60px ms-5px"
            onClick={handleClose}
          >
            취소
          </button>
        )}
      </Modal.Footer>
    </>
  );
};

export default DetailAidModal;
