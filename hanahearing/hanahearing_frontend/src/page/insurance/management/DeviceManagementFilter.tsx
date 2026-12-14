import { useGetProductListManufacturer } from '../../product/management/list/hooks/useGetProductListManufacturer';
import { useModal } from '../../../common/hooks/useModal';
import ProductSelectInner from '../../../common/component/modal/common/ProductSelectInner';
import InputSelectUc from '../../../common/component/fields/select/InputSelectUc';
import { useForm, useWatch } from 'react-hook-form';
import { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

interface FilterForm {
  productId: string;
  productName: string;
  franchiseId: string;
  manufacturerId: string;
  page: number;
  size: number;
}

export const DeviceManagementFilter = () => {
  const { handleModal, resetModal } = useModal();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const skipProductClearOnManufacturerRef = useRef(true);
  const prevManufacturerIdRef = useRef<string | undefined>(undefined);
  const { control, setValue, handleSubmit, reset } = useForm<FilterForm>({
    defaultValues: {
      productId: '',
      productName: '',
      franchiseId: '',
      manufacturerId: '',
      page: 1,
      size: 10,
    },
  });
  const manufacturerId = useWatch({ control, name: 'manufacturerId' });
  const productName = useWatch({ control, name: 'productName' });

  const { manufacturerOptionList } = useGetProductListManufacturer(
    true,
    '전체',
  );

  // 브라우저 뒤로가기 등으로 URL이 바뀌면 폼·목록 쿼리와 동기화
  useEffect(() => {
    skipProductClearOnManufacturerRef.current = true;
    const nextManufacturerId = searchParams.get('manufacturerId') ?? '';
    const nextProductId = searchParams.get('productId') ?? '';
    const nextPage = Number(searchParams.get('page')) || 1;
    const nextSize = Number(searchParams.get('size')) || 10;
    const nextProductName = searchParams.get('productName') ?? '';
    reset({
      productId: nextProductId,
      productName: nextProductName,
      franchiseId: '',
      manufacturerId: nextManufacturerId,
      page: nextPage,
      size: nextSize,
    });
    // 같은 틱에서 돌는 제조사 effect가 useWatch 이전 값을 보면 ref만으로 맞춤
    prevManufacturerIdRef.current = nextManufacturerId;
  }, [searchParams, reset]);

  // 사용자가 제조사만 바꾼 땐 상품 선택이 무효해질 수 있어 초기화(URL 동기화로 바뀐 때는 skip으로 제외)
  useEffect(() => {
    if (skipProductClearOnManufacturerRef.current) {
      skipProductClearOnManufacturerRef.current = false;
      return;
    }
    if (prevManufacturerIdRef.current !== manufacturerId) {
      setValue('productId', '');
      setValue('productName', '');
    }
    prevManufacturerIdRef.current = manufacturerId;
  }, [manufacturerId, setValue]);

  const selectProduct = (data: any) => {
    const { productData } = data;
    resetModal(1);
    setValue('productName', productData.productName);
    setValue('productId', productData.productId);
  };

  const productSearchClick = () => {
    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <ProductSelectInner
          manufacturerId={manufacturerId}
          btnSelect={selectProduct}
        />
      ),
      title: '상품선택',
      modalSize: 'xl',
      className: 'my_modal',
    });
  };

  const onSubmit = (data: FilterForm) => {
    const q = new URLSearchParams();
    if (data.productId) {
      q.set('productId', data.productId);
    }
    if (data.manufacturerId) {
      q.set('manufacturerId', data.manufacturerId);
    }
    q.set('page', String(data.page));
    q.set('size', String(data.size));
    if (data.productName) {
      q.set('productName', data.productName);
    }
    const qs = q.toString();
    navigate(
      `${process.env.PUBLIC_URL}/insurance/device/management${qs ? `?${qs}` : ''}`,
    );
  };

  return (
    <div className="filter_wrap">
      <div className="d-flex align-items-center justify-content-between">
        <div className="row w-100">
          <div className="col-md-4 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                제조사
              </label>
              <InputSelectUc
                className={'form-select w-135px'}
                control={control}
                name={'manufacturerId'}
              >
                {manufacturerOptionList.map((item) => item)}
              </InputSelectUc>
              <input
                type="text"
                className="form-control ms-5px w-285px"
                value={productName}
                disabled={true}
              />
              <button
                className="btn btn-success color-2 w-100px btn_sm ml-5px"
                onClick={productSearchClick}
              >
                <img
                  src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
                  alt=""
                />
                상품선택
              </button>
            </div>
          </div>
        </div>

        <button
          className="btn btn-success color-2 w-80px btn_sm"
          onClick={handleSubmit(onSubmit)}
        >
          <img
            src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
            alt=""
          />
          검색
        </button>
      </div>
    </div>
  );
};
