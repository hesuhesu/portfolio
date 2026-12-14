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
  ProductCategoryOutputType,
} from '../interface';
import { DefaultResType } from '../../../../common/types/response';
import { useModal } from '../../../../common/hooks/useModal';

export default function useProductCategoryOutput(
  param: TreeNodeType | null,
  afterCreateCallback?: () => any,
  afterModifyCallback?: () => any,
  afterDeleteCallback?: () => any,
) {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  const key = 'output';

  // 조회
  const { data } = useQuery<
    DefaultResType<ProductCategoryOutputType>,
    Error,
    ProductCategoryOutputType
  >({
    queryFn: () => {
      if (!param) {
        return Promise.reject(new Error('param is null'));
      } else {
        return getProductCategoryApi(key, Number(param.id));
      }
    },
    queryKey: ['getProductCategoryOutput', param],
    select: (res) => res.data.result,
    enabled: param !== null && param.mainType !== 'main' && param.type === key,
  });

  // 수정
  const {
    mutate: mutatePutProductCategoryOutput,
    mutateAsync: mutateAsyncPutProductCategoryOutput,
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
              queryKey: ['getProductCategoryOutput'],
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
    mutate: mutateDeleteProductCategoryOutput,
    mutateAsync: mutateAsyncDeleteProductCategoryOutput,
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
    mutate: mutatePostProductCategoryOutput,
    mutateAsync: mutateAsyncPostProductCategoryOutput,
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
    mutatePutProductCategoryOutput,
    mutateAsyncPutProductCategoryOutput,
    mutateDeleteProductCategoryOutput,
    mutateAsyncDeleteProductCategoryOutput,
    mutatePostProductCategoryOutput,
    mutateAsyncPostProductCategoryOutput,
  };
}
