import { useAtomValue } from 'jotai';
import { useState } from 'react';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import { siteInfo } from '../../../../../common/state';
import { usePatchPurchaseId } from '../../../../../hooks/purchase/usePatchPurchaseId';
import { usePostPurchaseCancelId } from '../../../../../hooks/purchase/usePostPurchaseCancelId';
import { usePostPurchaseList } from '../../../../../hooks/purchase/usePostPurchaseList';
import { usePostPurchaseOrderedId } from '../../../../../hooks/purchase/usePostPurchaseOrderedId';
import { usePostPurchasePaymentId } from '../../../../../hooks/purchase/usePostPurchasePaymentId';
import { usePostPurchaseRetryId } from '../../../../../hooks/purchase/usePostPurchaseRetryId';
import { usePostPurchaseReturnedId } from '../../../../../hooks/purchase/usePostPurchaseReturnedId';
import { toQuantityNumber } from '../../../../../common/utils/unformatNumber';

const CompleteModal = ({
  elseQuantity,
  quantity,
  data,
}: {
  elseQuantity?: number;
  quantity?: number;
  data: any;
}) => {
  const { role } = useRole();
  const site = useAtomValue(siteInfo);
  const { handleModal } = useModal();
  const [comment, setComment] = useState<string>('');

  const { mutate: patchPurchaseId } = usePatchPurchaseId(9);
  // 반려 처리
  const { mutate: postPurchaseReturnedId } = usePostPurchaseReturnedId(9);
  // 지급 완료
  const { mutate: postPurchasePaymentId } = usePostPurchasePaymentId(9);
  // 요청 취소 처리
  const { mutate: postPurchaseCancelId } = usePostPurchaseCancelId(9);
  // 요청
  const { mutate: postPurchaseRetryId } = usePostPurchaseRetryId(9);
  // 발주 완료
  const { mutate: postPurchaseOrderedId } = usePostPurchaseOrderedId(9);

  // 구매 요청
  const { mutate: postPurchaseList } = usePostPurchaseList(10, true);

  const handleSubmit = () => {
    // if (!comment) {
    //   handleModal({
    //     isOpen: true,
    //     title: '알림',
    //     contents: '상태 변경에 따른 코멘트가 있다면 입력해주세요.',
    //     type: 'alert',
    //     depth: 5,
    //   });
    //   return;
    // }

    patchPurchaseId(
      {
        id: data?.id,
        vendors: data?.vendors,
        description: data?.description,
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            if (data?.status?.trim() === '지급완료') {
              postPurchasePaymentId(
                {
                  id: data?.id,
                  quantity: Number(quantity),
                  comment: comment,
                },
                {
                  onSuccess: (res) => {
                    if (
                      String(res?.data?.code) === '0000' &&
                      res?.status === 200 &&
                      elseQuantity
                    ) {
                      postPurchaseList([
                        {
                          materialId: data.materialId,
                          quantity: elseQuantity,
                          description: '',
                          requestTeam:
                            role === 3
                              ? '책임관리자'
                              : role === 4
                                ? '일반관리자'
                                : site?.teamName,
                          category1: data?.category1 ? data?.category1 : '',
                          category2: data?.category2 ? data?.category2 : '',
                          category3: data?.category3 ? data?.category3 : '',
                          productName: data?.productName
                            ? data?.productName
                            : '',
                          siteId: Number(site?.siteId),
                          comment:
                            '[자동요청] 지급수량 부족으로 인한 자동 구매요청',
                          requester: data?.requester ? data?.requester : '',
                          requesterUid: data?.requesterUid
                            ? Number(data?.requesterUid)
                            : null,
                        },
                      ]);
                    }
                  },
                },
              );
              return;
            }
            if (data?.status?.trim() === '반려') {
              postPurchaseReturnedId({
                id: data?.id,
                comment: comment,
              });
              return;
            }
            if (data?.status?.trim() === '요청취소') {
              postPurchaseCancelId({
                id: data?.id,
                comment: comment,
              });
              return;
            }
            if (data?.status?.trim() === '요청') {
              postPurchaseRetryId({
                id: data?.id,
                comment: comment,
                quantity: toQuantityNumber(data?.quantity),
                amount: data?.amount,
              });
              return;
            }
            if (data?.status?.trim() === '발주완료') {
              postPurchaseOrderedId({
                id: data?.id,
                comment: comment,
                quantity: toQuantityNumber(data?.quantity),
                dueDate: data?.dueDate,
              });
              return;
            }
          }
        },
      },
    );
  };

  return (
    <>
      <section className='modal_body'>
        <div className='my_textarea_wrap'>
          <textarea
            className='my_textarea mod'
            placeholder='상태 변경에 따른 코멘트가 있다면 입력해주세요.'
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            style={{ minHeight: '180px' }}
          ></textarea>
        </div>
      </section>
      <footer className='modal_footer'>
        <div className='flex_end'>
          <TotalBtn
            btnText='변경하기'
            className='color1'
            onClick={handleSubmit}
          />
        </div>
      </footer>
    </>
  );
};

export default CompleteModal;
