import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  deleteProductCategoryApi,
  getProductCategoryApi,
  postProductCategoryApi,
  putProductCategoryApi,
} from '../../../../api/product/category';
import { TreeNodeType } from '../../../../common/component/tree/Tree';
import {
  ProductCategoryEditType,
  ProductCategoryPlatformType,
} from '../interface';
import { DefaultResType } from '../../../../common/types/response';
import { useModal } from '../../../../common/hooks/useModal';

export default function useProductCategoryPlatform(
  param: TreeNodeType | null,
  afterCreateCallback?: () => any,
  afterModifyCallback?: () => any,
  afterDeleteCallback?: () => any,
) {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  const key = 'platform';

  // 조회
  const { data } = useQuery<
    DefaultResType<ProductCategoryPlatformType>,
    Error,
    ProductCategoryPlatformType
  >({
    queryFn: () => {
      if (!param) {
        return Promise.reject(new Error('param is null'));
      } else {
        return getProductCategoryApi(key, Number(param.id));
      }
    },
    queryKey: ['getProductCategoryPlatform', param],
    select: (res) => res.data.result,
    enabled: param !== null && param.mainType !== 'main' && param.type === key,
  });

  // 수정
  const {
    mutate: mutatePutProductCategoryPlatform,
    mutateAsync: mutateAsyncPutProductCategoryPlatform,
  } = useMutation({
    mutationFn: (param: { id: number; data: ProductCategoryEditType }) =>
      putProductCategoryApi(key, param.id, param.data),
    onSuccess: (r) => {
      const res = r.data;

      if (res.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: '수정되었습니다.',
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getProductCategoryAll'] });
            qc.invalidateQueries({
              queryKey: ['getProductCategoryPlatform'],
            });
            afterModifyCallback && afterModifyCallback();
          },
        });
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: res.message,
        });
      }
    },
  });

  // 삭제
  const {
    mutate: mutateDeleteProductCategoryPlatform,
    mutateAsync: mutateAsyncDeleteProductCategoryPlatform,
  } = useMutation({
    mutationFn: (param: number) => deleteProductCategoryApi(key, param),
    onSuccess: (r) => {
      const res = r.data;

      if (res.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: '삭제되었습니다.',
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getProductCategoryAll'] });
            afterDeleteCallback && afterDeleteCallback();
          },
        });
      } else {
        // 삭제 API는 HTTP 오류 body를 그대로 돌려주므로, 연결된 상품으로 막힌 경우도 여기 문구가 모달에 나온다.
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: res.message,
        });
      }
    },
  });

  // 등록(추가)
  const {
    mutate: mutatePostProductCategoryPlatform,
    mutateAsync: mutateAsyncPostProductCategoryPlatform,
  } = useMutation({
    mutationFn: (param: ProductCategoryEditType) =>
      postProductCategoryApi(key, param),
    onSuccess: (r) => {
      const res = r.data;

      if (res.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: '등록되었습니다.',
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getProductCategoryAll'] });
            afterCreateCallback && afterCreateCallback();
          },
        });
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: res.message,
        });
      }
    },
  });

  return {
    data,
    mutatePutProductCategoryPlatform,
    mutateAsyncPutProductCategoryPlatform,
    mutateDeleteProductCategoryPlatform,
    mutateAsyncDeleteProductCategoryPlatform,
    mutatePostProductCategoryPlatform,
    mutateAsyncPostProductCategoryPlatform,
  };
}
