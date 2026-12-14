import { useLocation, useParams } from 'react-router-dom';
import { useGetProductDetail } from './hooks/useGetProductDetail';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import {
  defaultProductManagementDetailIncomingListMap,
  defaultProductManagementDetailMap,
  defaultProductManagementDetailSaleListMap,
  defaultProductManagementDetailSubInfoSearchParam,
  ProductManagementDetailSaleListMapType,
  ProductManagementDetailSubInfoSearchParamType,
  ProductManagementModifyFileType,
  ProductManagementModifySchema,
  ProductManagementModifyType,
} from '../interface/detail';
import Basic from './features/Basic';
import Detail from './features/Detail';
import Incoming from './features/Incoming';
import Sales from './features/Sales';
import { useEffect, useState } from 'react';
import { useGetProductDetailIncomingList } from './hooks/useGetProductDetailIncomingList';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';
import { usePutProductDetailDisable } from './hooks/usePutProductDetailDisable';
import { useModal } from '../../../../common/hooks/useModal';
import BasicModify from './features/BasicModify';
import DetailModify from './features/DetailModify';
import { FormProvider, useForm } from 'react-hook-form';
import dayjs from 'dayjs';
import { toLocalDateStringOrNull } from '../../../../common/utils/formatDay';
import { usePutProductDetail } from './hooks/usePutProductDetail';
import { useGetProductDetailSaleList } from './hooks/useGetProductDetailSaleList';

export default function ProductManagementDetail() {
  const separator = String.fromCharCode(0x1c);

  const jwt = useAtomValue(jwtInfo);
  const userId = Number(jwt?.userId);
  const { id } = useParams();
  const location = useLocation();
  const paramId = id && !isNaN(Number(id)) ? Number(id) : 0;
  const franchiseId = useAtomValue(franchiseIdAtom);

  const [isModify, setIsModify] = useState<boolean>(false);
  const returnSearch = (
    ((location.state as { returnSearch?: string } | null)?.returnSearch ??
      location.search ??
      '') as string
  ).trim();

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const goToList = () => {
    goToNavigation(`product/management${returnSearch}`, {}, false);
  };

  // 상품 상세 정보
  const { data: getProductDetailApiData } = useGetProductDetail(
    paramId,
    goToList,
  );
  const productDetail =
    getProductDetailApiData || defaultProductManagementDetailMap;

  // 입고 현황
  const [incomingListSearchParam, setIncomingListSearchParam] =
    useState<ProductManagementDetailSubInfoSearchParamType>(
      defaultProductManagementDetailSubInfoSearchParam,
    );
  const { data: getProductDetailIncomingListApiData } =
    useGetProductDetailIncomingList(incomingListSearchParam);
  const productIncomingListMap =
    getProductDetailIncomingListApiData ||
    defaultProductManagementDetailIncomingListMap;

  // 판매 현황
  const [saleListSearchParam, setSaleListSearchParam] =
    useState<ProductManagementDetailSubInfoSearchParamType>(
      defaultProductManagementDetailSubInfoSearchParam,
    );
  const { data: getProductDetailSaleListApiData } =
    useGetProductDetailSaleList(saleListSearchParam);
  const productSaleListMap: ProductManagementDetailSaleListMapType =
    getProductDetailSaleListApiData ??
    defaultProductManagementDetailSaleListMap;

  useEffect(() => {
    setIncomingListSearchParam({
      ...incomingListSearchParam,
      productId: paramId,
      franchiseId: franchiseId,
    });
    setSaleListSearchParam({
      ...saleListSearchParam,
      productId: paramId,
      franchiseId: franchiseId,
    });
  }, [paramId, franchiseId]);

  // 상품 삭제
  const { mutate: mutatePutProductDetailDisable } =
    usePutProductDetailDisable(goToList);

  // 삭제 버튼 callback
  const btnDelete = () => {
    handleModal({
      isOpen: true,
      contents: '삭제하시겠습니까?',
      type: 'warning',
      callback: () => mutatePutProductDetailDisable(paramId),
    });
  };

  // 상품 수정
  const { mutate: mutatePutProductDetail } = usePutProductDetail(() =>
    toggleModify(),
  );

  // 수정 객체
  const form = useForm<ProductManagementModifyType>({
    defaultValues: (() => {
      const fileList = [
        ...(productDetail.filesByType['MANUAL'] ?? []),
        ...(productDetail.filesByType['EXE'] ?? []),
        ...(productDetail.filesByType['CERT'] ?? []),
      ].sort(
        (a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf(),
      );

      return {
        ...productDetail.productDetailData,
        // 레거시 상품 canSubsidy null → Zod z.boolean() 거절 방지
        canSubsidy: productDetail.productDetailData.canSubsidy ?? false,
        // 주문 필요 여부 미입력은 필요
        orderRequired: productDetail.productDetailData.orderRequired ?? true,
        productNameKor: String(
          productDetail.productDetailData.productNameKor ?? '',
        ).trim(),
        thumbnail: productDetail.filesByType['THUMBNAIL']?.at(0) ?? null,
        thumbnailMetaJson:
          (productDetail.filesByType['THUMBNAIL'] as any[])?.at(0) ?? null,
        files: fileList ?? [],
        fileMetaJson: (fileList as any[]) ?? [],
        hearingAidOutputList: productDetail.productDetailData.hearingAidOutput
          ? productDetail.productDetailData.hearingAidOutput
              .split('|')
              .filter((el) => el && el !== '')
          : [],
      };
    })(),
  });

  useEffect(() => {
    if (!isModify && productDetail.productDetailData) {
      const fileList = [
        ...(productDetail.filesByType['MANUAL'] ?? []),
        ...(productDetail.filesByType['EXE'] ?? []),
        ...(productDetail.filesByType['CERT'] ?? []),
      ].sort(
        (a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf(),
      );

      form.reset({
        ...productDetail.productDetailData,
        canSubsidy: productDetail.productDetailData.canSubsidy ?? false,
        // 주문 필요 여부 미입력은 필요
        orderRequired: productDetail.productDetailData.orderRequired ?? true,
        productNameKor: String(
          productDetail.productDetailData.productNameKor ?? '',
        ).trim(),
        thumbnail: productDetail.filesByType['THUMBNAIL']?.at(0) ?? null,
        thumbnailMetaJson:
          (productDetail.filesByType['THUMBNAIL'] as any[])?.at(0) ?? null,
        files: fileList ?? [],
        fileMetaJson: (fileList as any[]) ?? [],
        hearingAidOutputList: productDetail.productDetailData.hearingAidOutput
          ? productDetail.productDetailData.hearingAidOutput
              .split('|')
              .filter((el) => el && el !== '')
          : [],
      });
    }
  }, [isModify, productDetail.productDetailData]);

  // 수정 모드 toggle
  const toggleModify = () => {
    if (!isModify && productDetail.productDetailData.alias !== '') {
      setAliasList(
        productDetail.productDetailData.alias
          ? productDetail.productDetailData.alias.split(separator)
          : [],
      );
    }
    setIsModify(!isModify);
  };

  // 수정 버튼 callback
  const btnModify = () => {
    // 파일 및 대표 이미지의 metaJson list 가공
    const metaJsonList = [];

    if (form.getValues('thumbnailMetaJson') !== null) {
      const tmj = form.getValues(
        'thumbnailMetaJson',
      ) as ProductManagementModifyFileType;

      metaJsonList.push({
        fileKey: tmj.fileKey,
        fileType: tmj.fileType,
        description: tmj.description ?? '',
      });
    }
    if (form.getValues('fileMetaJson') !== null) {
      form.getValues('fileMetaJson').map((fmj) =>
        metaJsonList.push({
          fileKey: fmj.fileKey,
          fileType: fmj.fileType,
          description: fmj.description ?? '',
        }),
      );
    }

    // 파일 및 대표 이미지의 file list 가공
    const fileList = [];

    if (form.getValues('thumbnail') !== null) {
      fileList.push(form.getValues('thumbnail'));
    }
    if (form.getValues('files') !== null) {
      form.getValues('files').map((f) => fileList.push(f));
    }

    // 첨부파일 행은 있는데 첨부파일이 선택되지 않은 행이 있을 경우
    if (fileList.length !== 0 && fileList.some((file) => file === null)) {
      handleModal({
        isOpen: true,
        contents: '첨부파일을 선택해주세요.',
        type: 'alert',
      });

      return;
    }

    // 선택한 출력(output) stringify
    const outputString = form.getValues('hearingAidOutputList')?.join('|');

    const fd = new FormData();
    const vals = form.getValues();
    const d = {
      ...vals,
      fileMetaJson: metaJsonList,
      files: fileList,
      // API/폼은 isPromotion·isManufacturerPromotion, Zod는 promotion·manufacturerPromotion도 필수
      promotion: vals.isPromotion ?? false,
      manufacturerPromotion: vals.isManufacturerPromotion ?? false,
      productNameKor: String(vals.productNameKor ?? '').trim(),
      promotionStartDate: toLocalDateStringOrNull(vals.promotionStartDate),
      promotionEndDate: toLocalDateStringOrNull(vals.promotionEndDate),
      hearingAidOutput: outputString,
      alias: aliasList.join(separator),
    };

    const parse = ProductManagementModifySchema.safeParse(d);
    if (!parse.success) {
      const err = parse.error?.issues?.at(0);
      handleModal({
        isOpen: true,
        contents: err?.message ?? '입력값을 확인해주세요.',
        type: 'alert',
      });
      return;
    }

    const parseData = parse.data;

    fd.append(
      'req',
      new Blob([JSON.stringify(parseData)], { type: 'application/json' }),
    );

    fd.append('userId', String(userId));
    parseData.files?.map((f) => fd.append('files', f));

    mutatePutProductDetail({ data: fd, productId: paramId });
  };

  // 추가 검색 키워드 리스트
  const [aliasList, setAliasList] = useState<string[]>([]);

  return (
    <>
      <h3 className="page_title mb-20px">상품정보 조회</h3>

      {!isModify ? (
        <>
          <Basic productDetail={productDetail} />
          <Detail
            productDetail={productDetail}
            goToList={goToList}
            toggleModify={toggleModify}
            btnDelete={btnDelete}
          />
        </>
      ) : (
        <FormProvider {...form}>
          <BasicModify aliasList={aliasList} setAliasList={setAliasList} />
          <DetailModify btnModify={btnModify} toggleModify={toggleModify} />
        </FormProvider>
      )}

      <div className="row">
        <div className="col-6">
          <Incoming
            productIncomingListMap={productIncomingListMap}
            incomingListSearchParam={incomingListSearchParam}
            setIncomingListSearchParam={setIncomingListSearchParam}
          />
        </div>

        <div className="col-6">
          <Sales
            productSaleListMap={productSaleListMap}
            saleListSearchParam={saleListSearchParam}
            setSaleListSearchParam={setSaleListSearchParam}
          />
        </div>
      </div>
    </>
  );
}
