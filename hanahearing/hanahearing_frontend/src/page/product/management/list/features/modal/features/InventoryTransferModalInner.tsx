import Modal from 'react-bootstrap/Modal';
import { useForm } from 'react-hook-form';
import { useEffect, useMemo } from 'react';
import { useModal } from '../../../../../../../common/hooks/useModal';
import InputSelectUc from '../../../../../../../common/component/fields/select/InputSelectUc';
import { useGetFranchise } from '../hooks/useGetFranchise';
import usePostInventoryTransfer from '../hooks/usePostInventoryTransfer';

type FormValues = {
  toFranchiseId: string;
};

interface Props {
  inventoryIds: number[];
  /** 현재 조회 중인 센터 — 목적지 목록에서 제외 */
  fromFranchiseId: number;
  modalDepth: number;
  /** 이동 성공 후 선택 초기화 등 */
  onTransferred?: () => void;
}

/** 재고 이동 — 목적지 센터 선택 모달 */
export default function InventoryTransferModalInner({
  inventoryIds,
  fromFranchiseId,
  modalDepth,
  onTransferred,
}: Props) {
  const { resetModal } = useModal();
  const { franchiseList } = useGetFranchise();
  const { mutate, isPending } = usePostInventoryTransfer(
    modalDepth,
    onTransferred,
  );

  // 현재 센터는 목적지에서 제외 (목록은 useGetFranchise: 본부=전체, 직영=H/HH, 가맹=소속)
  const destinationOptions = useMemo(
    () =>
      franchiseList.filter(
        (item: { franchiseId: number }) =>
          Number(item.franchiseId) !== Number(fromFranchiseId),
      ),
    [franchiseList, fromFranchiseId],
  );

  const form = useForm<FormValues>({
    defaultValues: { toFranchiseId: '' },
  });

  useEffect(() => {
    if (destinationOptions.length === 0) return;
    const current = form.getValues('toFranchiseId');
    const stillValid = destinationOptions.some(
      (item: { franchiseId: number }) => String(item.franchiseId) === current,
    );
    if (!stillValid) {
      form.setValue('toFranchiseId', String(destinationOptions[0].franchiseId));
    }
  }, [destinationOptions, form]);

  const onSubmit = form.handleSubmit((data) => {
    const toFranchiseId = Number(data.toFranchiseId);
    if (!toFranchiseId) return;
    mutate({ inventoryIds, toFranchiseId });
  });

  return (
    <>
      <Modal.Body>
        <div className="frm_row align-items-center">
          <label className="form-label frm_label mb-0">이동할 센터</label>
          <InputSelectUc
            control={form.control}
            name="toFranchiseId"
            className="w-200px"
            rules={{ required: true }}
          >
            {destinationOptions.length === 0 ? (
              <option value="">선택 가능한 센터 없음</option>
            ) : (
              destinationOptions.map(
                (item: { franchiseId: number; centerName: string }) => (
                  <option key={item.franchiseId} value={item.franchiseId}>
                    {item.centerName}
                  </option>
                ),
              )
            )}
          </InputSelectUc>
        </div>
        <p className="text-muted small mt-15px mb-0">
          선택한 재고 {inventoryIds.length}건을 목적 센터로 이동합니다.
        </p>
      </Modal.Body>
      <Modal.Footer className="justify-content-end gap-1">
        <button
          type="button"
          className="btn btn-light color-3 btn_md"
          disabled={isPending}
          onClick={() => resetModal(modalDepth)}
        >
          취소
        </button>
        <button
          type="button"
          className="btn btn-primary color-3 btn_md"
          disabled={isPending || destinationOptions.length === 0}
          onClick={() => void onSubmit()}
        >
          이동
        </button>
      </Modal.Footer>
    </>
  );
}
