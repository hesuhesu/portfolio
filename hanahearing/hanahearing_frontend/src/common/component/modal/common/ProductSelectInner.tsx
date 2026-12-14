import Modal from 'react-bootstrap/Modal';
import { SubmitHandler, useForm } from 'react-hook-form';
import {
  defaultProductManagementListMap,
  defaultProductManagementListSearchParam,
  ProductManagementListElementType,
  ProductManagementListSearchParamType,
} from '../../../../page/product/management/interface/list';
import InputSelectUc from '../../fields/select/InputSelectUc';
import InputTextUc from '../../fields/text/InputTextUc';
import { useGetProductListManufacturer } from '../../../../page/product/management/list/hooks/useGetProductListManufacturer';
import { useGetProductListPlatform } from '../../../../page/product/management/list/hooks/useGetProductListPlatform';
import { useGetProductListType } from '../../../../page/product/management/list/hooks/useGetProductListType';
import { useGetProductListOutput } from '../../../../page/product/management/list/hooks/useGetProductListOutput';
import React, { useEffect, useState } from 'react';
import { useGetProductList } from '../../../../page/product/management/list/hooks/useGetProductList';
import EmptyTr from '../../EmptyTr';
import PaginationSub from '../../pagination/PaginationSub';
import { useAtomValue } from 'jotai/index';
import { franchiseCodeAtom, jwtInfo } from '../../../state';
import DisplayNumber from '../../fields/number/DisplayNumber';
import { useModal } from '../../../hooks/useModal';

interface Props {
  manufacturerId?: string;
  btnSelect: (data: ProductManagementListElementType) => any;
  categoryId?: string;
}

export default function ProductSelectInner({
  manufacturerId,
  btnSelect,
  categoryId,
}: Props) {
  const { handleModal } = useModal();
  const franchiseCode = useAtomValue(franchiseCodeAtom);
  const jwt = useAtomValue(jwtInfo);

  // 상품 목록 검색 파라미터
  const [searchParam, setSearchParam] =
    useState<ProductManagementListSearchParamType>({
      ...defaultProductManagementListSearchParam,
      categoryId: categoryId ? categoryId : null,
      manufacturerId:
        manufacturerId ??
        defaultProductManagementListSearchParam.manufacturerId,
    });
  const { watch, control, getValues, setValue, handleSubmit } =
    useForm<ProductManagementListSearchParamType>({
      defaultValues: searchParam,
    });

  // 상품 목록 데이터
  const { data: getProductListApiData } = useGetProductList(searchParam, true);
  const productListMap =
    getProductListApiData || defaultProductManagementListMap;
  const productList = productListMap.items ?? [];
  const totalCount = productListMap.total ?? 0;

  // 제조사
  const { manufacturerOptionList, manufacturerList } =
    useGetProductListManufacturer();

  // 플랫폼
  const { platformOptionList } = useGetProductListPlatform(
    watch('manufacturerId') ?? '',
    watch('categoryId') ?? '',
    true,
    '전체',
  );

  // 타입
  const { typeOptionList } = useGetProductListType(
    watch('manufacturerId') ?? '',
    '',
    true,
    '전체',
  );

  // 출력
  const { outputOptionList } = useGetProductListOutput(
    watch('manufacturerId') ?? '',
    '',
    true,
    '전체',
  );

  // 제조사 변경 시 나머지 값 초기화
  useEffect(() => {
    setValue('platformId', null);
    setValue('typeValue', null);
    setValue('outputValue', null);
  }, [watch('manufacturerId')]);

  const onSubmit: SubmitHandler<ProductManagementListSearchParamType> = () => {
    setSearchParam(getValues());
  };

  // 상품 목록 행 클릭
  const [selectedItem, setSelectedItem] =
    useState<ProductManagementListElementType | null>(null);
  const clickRow = (item: ProductManagementListElementType) =>
    setSelectedItem(item);

  return (
    <>
      <Modal.Body>
        <form
          className="filter_wrap filter_modal mobile_mod"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="row">
            <div className="col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  제조사
                </label>
                <InputSelectUc
                  className={'w-150px'}
                  control={control}
                  name={'manufacturerId'}
                  disabled={!watch('categoryId') || watch('categoryId') == ''}
                >
                  {manufacturerOptionList.map((item) => item)}
                </InputSelectUc>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  검색어
                </label>
                <div className="flex-center-between w-100 mob_search">
                  <div className="d-flex flex-wrap gap-10px">
                    <InputSelectUc
                      className={'w-180px'}
                      control={control}
                      name={'platformId'}
                      disabled={
                        !watch('manufacturerId') ||
                        watch('manufacturerId') == ''
                      }
                    >
                      {platformOptionList.map((item) => item)}
                    </InputSelectUc>
                    <InputSelectUc
                      className={'w-135px ms-5px'}
                      control={control}
                      name={'typeValue'}
                      disabled={
                        !watch('manufacturerId') ||
                        watch('manufacturerId') == ''
                      }
                    >
                      {typeOptionList.map((item) => item)}
                    </InputSelectUc>
                    <InputSelectUc
                      className={'w-135px ms-5px'}
                      control={control}
                      name={'outputValue'}
                      disabled={
                        !watch('manufacturerId') ||
                        watch('manufacturerId') == ''
                      }
                    >
                      {outputOptionList.map((item) => item)}
                    </InputSelectUc>
                    <InputTextUc
                      className={'w-285px ms-5px'}
                      control={control}
                      name={'productName'}
                      placeholder="모델명"
                    />
                  </div>
                  <button className="btn btn-success color-2 btn_sm w-80px ms-5px">
                    <img
                      src={
                        process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'
                      }
                      alt=""
                    />
                    검색
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>

        <div className="divider_modal" />

        <div className="table_stats">
          검색 결과 <span>{totalCount}</span>건
        </div>

        <div className="table_scroll web_table">
          <table className="table table-bordered my_table">
            <colgroup>
              <col />
              <col style={{ width: '120px' }} />
              <col style={{ width: '270px' }} />
              <col style={{ width: '95px' }} />
              <col style={{ width: '95px' }} />
              {jwt?.role !== '3' && <col style={{ width: '130px' }} />}
            </colgroup>
            <thead>
              <tr>
                <th>모델명</th>
                <th>형태</th>
                <th>출력</th>
                <th>배터리</th>
                <th>보증</th>
                {jwt?.role !== '3' && <th>소비자 가격</th>}
              </tr>
            </thead>
            <tbody>
              {productList.length === 0 ? (
                <EmptyTr />
              ) : (
                productList.map((item) => (
                  <tr
                    className={`pointer ${selectedItem?.productData.productId == item.productData.productId ? 'grey' : ''}`}
                    onClick={() => clickRow(item)}
                  >
                    {/*<tr className={item == 0 ? 'grey' : ''}>*/}
                    <td>{item.productData.productName}</td>
                    <td className="text-center">
                      {item.productData.hearingAidTypeName}
                    </td>
                    <td className="text-center">
                      {item.productData.hearingAidOutputNameList?.join(',')}
                    </td>
                    <td className="text-center">
                      {item.productData.batteryName}
                    </td>
                    <td className="text-center">
                      {item.productData.warrantyPeriod &&
                      item.productData.warrantyPeriod > 0
                        ? `${item.productData.warrantyPeriod}개월`
                        : ''}
                    </td>
                    {jwt?.role !== '3' && (
                      <td className="text-end">
                        {/* H본부가 */}
                        {(franchiseCode === 'H' || franchiseCode === 'HH') && (
                          <DisplayNumber
                            value={Number(item.productData.hqPrice)}
                          />
                        )}
                        {/* G지점가 */}
                        {franchiseCode === 'G' && (
                          <DisplayNumber
                            value={Number(item.productData.franchisePrice)}
                          />
                        )}
                        {/* S지점가 */}
                        {franchiseCode === 'S' && (
                          <DisplayNumber
                            value={Number(item.productData.newFranchisePrice)}
                          />
                        )}
                        {/* 메디치지점가 */}
                        {franchiseCode === 'SP1' && (
                          <DisplayNumber
                            value={Number(item.productData.specialPrice1)}
                          />
                        )}
                        {/* SP2지점가 */}
                        {franchiseCode === 'SP2' && (
                          <DisplayNumber
                            value={Number(item.productData.specialPrice2)}
                          />
                        )}
                        {/* PH지점가 */}
                        {franchiseCode === 'PH' && (
                          <DisplayNumber
                            value={Number(item.productData.phPrice)}
                          />
                        )}
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* 모바일용 table, 반응형 제어, web에선 안보임 */}
        <table className="table table-bordered my_table mw-unset my_mobile_table border_b mob_table">
          <colgroup>
            <col style={{ width: '33.3%' }} />
            <col />
          </colgroup>
          {productList.length === 0 ? (
            <tbody>
              <EmptyTr />
            </tbody>
          ) : (
            productList.map((item) => (
              <tbody
                onClick={() => clickRow(item)}
                className={`pointer ${selectedItem?.productData.productId == item.productData.productId ? 'grey' : ''}`}
              >
                <tr>
                  <th>모델명</th>
                  <td className="p-5px">{item.productData.productName}</td>
                </tr>
                <tr>
                  <th>형태</th>
                  <td className="p-5px">
                    {item.productData.hearingAidTypeName}
                  </td>
                </tr>
                <tr>
                  <th>출력</th>
                  <td className="p-5px">
                    {item.productData.hearingAidOutputNameList?.join(',')}
                  </td>
                </tr>
                <tr>
                  <th>배터리</th>
                  <td className="p-5px">{item.productData.batteryName}</td>
                </tr>
                <tr>
                  <th>보증</th>
                  <td className="p-5px">
                    {item.productData.warrantyPeriod &&
                    item.productData.warrantyPeriod > 0
                      ? `${item.productData.warrantyPeriod}개월`
                      : ''}
                  </td>
                </tr>
                {jwt?.role !== '3' && (
                  <tr>
                    <th>소비자 가격</th>
                    <td className="p-5px">
                      {/* H본부가 */}
                      {(franchiseCode === 'H' || franchiseCode === 'HH') && (
                        <DisplayNumber
                          value={Number(item.productData.hqPrice)}
                        />
                      )}
                      {/* G지점가 */}
                      {franchiseCode === 'G' && (
                        <DisplayNumber
                          value={Number(item.productData.franchisePrice)}
                        />
                      )}
                      {/* S지점가 */}
                      {franchiseCode === 'S' && (
                        <DisplayNumber
                          value={Number(item.productData.newFranchisePrice)}
                        />
                      )}
                      {/* 메디치지점가 */}
                      {franchiseCode === 'SP1' && (
                        <DisplayNumber
                          value={Number(item.productData.specialPrice1)}
                        />
                      )}
                      {/* SP2지점가 */}
                      {franchiseCode === 'SP2' && (
                        <DisplayNumber
                          value={Number(item.productData.specialPrice2)}
                        />
                      )}
                      {/* PH지점가 */}
                      {franchiseCode === 'PH' && (
                        <DisplayNumber
                          value={Number(item.productData.phPrice)}
                        />
                      )}
                    </td>
                  </tr>
                )}
              </tbody>
            ))
          )}
        </table>

        <PaginationSub
          totalCount={totalCount}
          currentPage={searchParam.page}
          onChangeCallback={(i) => {
            setValue('page', i);
            setSearchParam({ ...searchParam, page: i });
          }}
        />
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary color-2 btn_sm w-60px"
          onClick={() => {
            if (selectedItem) {
              btnSelect(selectedItem);
            } else {
              handleModal({
                isOpen: true,
                type: 'alert',
                contents: '상품을 선택해주세요.',
                depth: 4,
              });
            }
          }}
        >
          선택
        </button>
      </Modal.Footer>
    </>
  );
}
