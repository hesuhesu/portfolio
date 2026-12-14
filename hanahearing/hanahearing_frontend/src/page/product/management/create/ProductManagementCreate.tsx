import Basic from './features/Basic';
import Detail from './features/Detail';
import { FormProvider, useForm } from 'react-hook-form';
import {
  defaultProductManagementCreate,
  ProductManagementCreateFileType,
  ProductManagementCreateSchema,
  ProductManagementModifyType,
} from '../interface/create';
import { useEffect, useState } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { usePostProductDetail } from './hooks/usePostProductDetail';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { toLocalDateStringOrNull } from '../../../../common/utils/formatDay';

export default function ProductManagementCreate() {
  const separator = String.fromCharCode(0x1c);

  const jwt = useAtomValue(jwtInfo);
  const userId = Number(jwt?.userId);

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const form = useForm<ProductManagementModifyType>({
    defaultValues: defaultProductManagementCreate,
  });

  // 상품 등록
  const { mutate, mutateAsync } = usePostProductDetail();

  // 상품 등록 버튼
  const btnSave = () => {
    // 파일 및 대표 이미지의 metaJson list 가공
    const metaJsonList = [];

    if (form.getValues('thumbnailMetaJson') !== null) {
      const tmj = form.getValues(
        'thumbnailMetaJson',
      ) as ProductManagementCreateFileType;

      metaJsonList.push({
        fileKey: tmj.fileKey,
        fileType: tmj.fileType,
        description: tmj.description,
      });
    }
    if (form.getValues('fileMetaJson') !== null) {
      form.getValues('fileMetaJson').map((fmj) =>
        metaJsonList.push({
          fileKey: fmj.fileKey,
          fileType: fmj.fileType,
          description: fmj.description,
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
      promotionStartDate: toLocalDateStringOrNull(vals.promotionStartDate),
      promotionEndDate: toLocalDateStringOrNull(vals.promotionEndDate),
      hearingAidOutput: outputString,
      alias: aliasList.join(separator),
    };

    const parse = ProductManagementCreateSchema.safeParse(d);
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

    mutate(fd);
  };

  // 상품 삭제 버튼
  const btnCancel = () => {
    goToNavigation('product/management', {}, false);
  };

  // // manufacturer 변경 시 플랫폼, 형태, 출력 초기화
  useEffect(() => {
    form.setValue('platformId', 0);
    form.setValue('hearingAidType', null);
    form.setValue('hearingAidOutput', null);
    form.setValue('hearingAidOutputList', []);
  }, [form.watch('manufacturerId')]);

  // 추가 검색 키워드 리스트
  const [aliasList, setAliasList] = useState<string[]>([]);

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">상품정보 등록</h3>

      <Basic aliasList={aliasList} setAliasList={setAliasList} />
      <Detail btnSave={btnSave} btnCancel={btnCancel} />
    </FormProvider>
  );
}
