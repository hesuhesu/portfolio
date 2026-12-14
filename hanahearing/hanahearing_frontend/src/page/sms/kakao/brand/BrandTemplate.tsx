import { useModal } from '../../../../common/hooks/useModal';
import { usePostBrandTemplateList } from './hooks/usePostBrandTemplateList';
import BrandTemplateTable from './features/BrandTemplateTable';
import BrandTemplateCreateBody from './mod/BrandTemplateCreateBody';

const BrandTemplate = () => {
  const { handleModal } = useModal();
  const { data: rows = [], isLoading } = usePostBrandTemplateList();

  const handleCreate = () => {
    handleModal({
      isOpen: true,
      title: '브랜드 메시지 템플릿 생성',
      className: 'my_modal',
      modalSize: 'lg',
      contents: <BrandTemplateCreateBody depth={2} />,
      type: '',
      depth: 2,
    });
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-15px">
        <div className="warning_box d-flex align-items-center">
          <img
            src={process.env.PUBLIC_URL + '/assets/icons/img_pop01.svg'}
            alt=""
          />
          <span>
            브랜드 메시지 템플릿은 승인 절차 없이 생성 즉시 사용할 수 있습니다.
          </span>
        </div>
        <button
          type="button"
          className="btn btn-primary btn_sm"
          onClick={handleCreate}
        >
          템플릿 생성
        </button>
      </div>

      {isLoading ? (
        <div className="text-center py-20px">불러오는 중...</div>
      ) : (
        <BrandTemplateTable rows={rows} />
      )}
    </>
  );
};

export default BrandTemplate;
