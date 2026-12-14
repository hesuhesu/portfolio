import ModalBtnPublish from '@/publishing/common/components/button/ModalBtnPublish';
import CommonModalPublish from '@/publishing/common/components/modal/CommonModalPublish';

const MyCareDocModalPublish = () => {
  return (
    <>
      <CommonModalPublish
        title="서류 미리보기"
        children={
          <>
            <div className="document_sec minh-400px"></div>
          </>
        }
        footer={
          <div className="flex_row_center g-12px">
            <ModalBtnPublish
              btnText="다운로드"
              className="line download minw-154px"
            />
            <ModalBtnPublish btnText="확인" className="color1" />
          </div>
        }
      />
    </>
  );
};

export default MyCareDocModalPublish;
