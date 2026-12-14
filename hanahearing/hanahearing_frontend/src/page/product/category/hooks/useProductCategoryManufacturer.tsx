import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  deleteProductCategoryApi,
  getProductCategoryApi,
  postProductCategoryApi,
  postProductManufacturerApi,
  putProductCategoryApi,
  putProductManufacturerApi,
} from '../../../../api/product/category';
import { TreeNodeType } from '../../../../common/component/tree/Tree';
import {
  ProductCategoryEditType,
  ProductCategoryManufacturerType,
} from '../interface';
import { DefaultResType } from '../../../../common/types/response';
import { useModal } from '../../../../common/hooks/useModal';

export default function useProductCategoryManufacturer(
  param: TreeNodeType | null,
  afterCreateCallback?: () => any,
  afterModifyCallback?: () => any,
  afterDeleteCallback?: () => any,
) {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  const key = 'manufacturer';

  // 조회
  const { data } = useQuery<
    DefaultResType<ProductCategoryManufacturerType>,
    Error,
    ProductCategoryManufacturerType
  >({
    queryFn: () => {
      if (!param) {
        return Promise.reject(new Error('param is null'));
      } else {
        return getProductCategoryApi(key, Number(param.id));
      }
    },
    queryKey: ['getProductCategoryManufacturer', param],
    select: (res) => res.data.result,
    enabled: param !== null && param.mainType !== 'main' && param.type === key,
  });

  // 수정
  const {
    mutate: mutatePutProductCategoryManufacturer,
    mutateAsync: mutateAsyncPutProductCategoryManufacturer,
  } = useMutation({
    mutationFn: (param: { id: number; data: FormData }) =>
      putProductManufacturerApi(param.id, param.data),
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
              queryKey: ['getProductCategoryManufacturer'],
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
    mutate: mutateDeleteProductCategoryManufacturer,
    mutateAsync: mutateAsyncDeleteProductCategoryManufacturer,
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
    mutate: mutatePostProductCategoryManufacturer,
    mutateAsync: mutateAsyncPostProductCategoryManufacturer,
  } = useMutation({
    mutationFn: (data: FormData) => postProductManufacturerApi(data),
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

  // 등록(추가) - FormData 방식
  // const {
  //   mutate: mutatePostProductCategoryManufacturerForm,
  //   mutateAsync: mutateAsyncPostProductCategoryManufacturerForm,
  // } = useMutation({
  //   mutationFn: (data: FormData) => postProductManufacturerApi(data),
  //   onSuccess: (r) => {
  //     const res = r.data;

  //     if (res.code === '0000') {
  //       handleModal({
  //         isOpen: true,
  //         type: 'confirm',
  //         contents: '등록되었습니다.',
  //         closeAction: () => {
  //           qc.invalidateQueries({ queryKey: ['getProductCategoryAll'] });
  //           afterCreateCallback && afterCreateCallback();
  //         },
  //       });
  //     } else {
  //       handleModal({
  //         isOpen: true,
  //         type: 'alert',
  //         contents: res.message,
  //       });
  //     }
  //   },
  //   onError: (error) => {
  //     console.error('Error:', error);

  //     handleModal({
  //       isOpen: true,
  //       type: 'alert',
  //       contents:
  //         (error as any).data?.message ?? '알 수 없는 오류가 발생했습니다.',
  //     });
  //   },
  // });

  return {
    data,
    mutatePutProductCategoryManufacturer,
    mutateAsyncPutProductCategoryManufacturer,
    mutateDeleteProductCategoryManufacturer,
    mutateAsyncDeleteProductCategoryManufacturer,
    mutatePostProductCategoryManufacturer,
    mutateAsyncPostProductCategoryManufacturer,
  };
}
