import { useQueryClient } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { useState } from 'react';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import { siteInfo } from '../../../../../common/state';
import {
  useExperiencePatchPurchaseId,
  useExperiencePostPurchaseCancelId,
  useExperiencePostPurchaseList,
  useExperiencePostPurchaseOrderedId,
  useExperiencePostPurchasePaymentId,
  useExperiencePostPurchaseRetryId,
  useExperiencePostPurchaseReturnedId,
} from '../../../../desktop/experience-purchase-request/_local/purchaseExperienceHooks';
import { appendPurchaseHistory } from '../../../../desktop/experience-purchase-request/_local/purchaseExperienceStore';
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
  const { handleModal, resetModal } = useModal();
  const qc = useQueryClient();
  const [comment, setComment] = useState<string>('');

  const closeExperienceOverlays = () => {
    for (let depth = 10; depth >= 2; depth -= 1) {
      resetModal(depth);
    }
  };

  const finishWithSuccess = (message: string) => {
    closeExperienceOverlays();
    handleModal({
      isOpen: true,
      title: '알림',
      contents: message,
      type: 'alert',
      depth: 2,
    });
  };

  const { mutate: patchPurchaseId } = useExperiencePatchPurchaseId(9);
  // 반려 처리
  const { mutate: postPurchaseReturnedId } =
    useExperiencePostPurchaseReturnedId(9);
  // 지급 완료
  const { mutate: postPurchasePaymentId } =
    useExperiencePostPurchasePaymentId(9);
  // 요청 취소 처리
  const { mutate: postPurchaseCancelId } = useExperiencePostPurchaseCancelId(9);
  // 요청
  const { mutate: postPurchaseRetryId } = useExperiencePostPurchaseRetryId(9);
  // 발주완료
  const { mutate: postPurchaseOrderedId } =
    useExperiencePostPurchaseOrderedId(9);

  // 구매 요청
  const { mutate: postPurchaseList } = useExperiencePostPurchaseList(10, true);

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
          if (String(res?.data?.code) !== '0000' || res?.status !== 200) return;
          const st = String(data?.status ?? '')
            .trim()
            .replace(/\s+/g, '');
          if (st === '지급완료') {
            postPurchasePaymentId(
              {
                id: data?.id,
                quantity: Number(quantity),
                comment: comment,
              },
              {
                onSuccess: (payRes) => {
                  if (
                    String(payRes?.data?.code) !== '0000' ||
                    payRes?.status !== 200
                  )
                    return;
                  if (elseQuantity) {
                    const autoComment =
                      '[자동요청] 지급수량 부족으로 인한 자동 구매요청';
                    postPurchaseList(
                      [
                        {
                          materialId: data.materialId,
                          quantity: elseQuantity,
                          description: '',
                          siteId: Number(site?.siteId),
                          category1: data?.category1 ? data?.category1 : '',
                          category2: data?.category2 ? data?.category2 : '',
                          category3: data?.category3 ? data?.category3 : '',
                          productName: data?.productName
                            ? data?.productName
                            : '',
                          unit: data?.unit ? String(data.unit) : '',
                          requestTeam:
                            role === 3
                              ? '책임관리자'
                              : role === 4
                                ? '일반관리자'
                                : site?.teamName,
                          comment: autoComment,
                          requester: data?.requester ? data?.requester : '',
                          requesterUid: data?.requesterUid
                            ? Number(data?.requesterUid)
                            : null,
                        },
                      ],
                      {
                        onSuccess: (purchaseRes) => {
                          if (
                            String(purchaseRes?.data?.code) !== '0000' ||
                            purchaseRes?.status !== 200
                          )
                            return;
                          if (!data?.id) return;
                          appendPurchaseHistory(Number(data.id), {
                            createdAt: new Date().toISOString(),
                            changer: '체험 사용자',
                            status: '요청',
                            comment: autoComment,
                          });
                          qc.invalidateQueries({ queryKey: ['expPurchase'] });
                        },
                      },
                    );
                  } else {
                    finishWithSuccess('지급 완료 처리되었습니다.');
                  }
                },
              },
            );
            return;
          }
          if (st === '반려') {
            postPurchaseReturnedId(
              { id: data?.id, comment: comment },
              { onSuccess: () => finishWithSuccess('반려 처리되었습니다.') },
            );
            return;
          }
          if (st === '요청취소') {
            postPurchaseCancelId(
              { id: data?.id, comment: comment },
              { onSuccess: () => finishWithSuccess('요청이 취소되었습니다.') },
            );
            return;
          }
          if (st === '요청') {
            postPurchaseRetryId(
              {
                id: data?.id,
                comment: comment,
                quantity: toQuantityNumber(data?.quantity),
                amount: data?.amount,
              },
              {
                onSuccess: () =>
                  finishWithSuccess('요청 상태로 변경되었습니다.'),
              },
            );
            return;
          }
          if (st === '발주완료') {
            postPurchaseOrderedId(
              {
                id: data?.id,
                comment: comment,
                quantity: toQuantityNumber(data?.quantity),
                dueDate: data?.dueDate,
              },
              {
                onSuccess: () => finishWithSuccess('발주 완료 처리되었습니다.'),
              },
            );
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
