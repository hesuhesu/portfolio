import ModalBtnPublish from '@/publishing/common/components/button/ModalBtnPublish';
import CommonModalPublish from '@/publishing/common/components/modal/CommonModalPublish';

type ListeningRecordSkipConfirmModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

const assetBase = import.meta.env.BASE_URL;

/** 자유기술 건너뛰기 — 추가 적립 안내 확인 모달 */
function ListeningRecordSkipConfirmModal({
  isOpen,
  onClose,
  onConfirm,
}: ListeningRecordSkipConfirmModalProps) {
  return (
    <CommonModalPublish
      isOpen={isOpen}
      onClose={onClose}
      className="maxw-328px"
      title="건너뛰기"
      footer={
        <div className="flex_row_center g-12px">
          <ModalBtnPublish btnText="취소" className="grey" onClick={onClose} />
          <ModalBtnPublish
            btnText="건너뛰기"
            className="color1"
            onClick={onConfirm}
          />
        </div>
      }
    >
      <div className="flex_col_center g-16px w-100">
        <img
          alt=""
          src={`${assetBase}assets/images/img_stop.png`}
          aria-hidden="true"
          width={100}
        />

        <p className="f-16px lh-140 t-center">
          자유기술 입력 시 <b className="f-20px t-orange3">포인트</b>{' '}
          <b className="f-20px t-brown">100P</b>가
          <br />
          추가 지급됩니다!
          <br />
          그래도 건너뛰시겠어요?
        </p>
      </div>
    </CommonModalPublish>
  );
}

export default ListeningRecordSkipConfirmModal;
