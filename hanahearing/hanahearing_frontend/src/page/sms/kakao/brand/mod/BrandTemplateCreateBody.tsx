import { Modal } from 'react-bootstrap';
import { FormProvider, useForm } from 'react-hook-form';
import {
  defaultPostBrandTemplatesCreateApiForm,
  PostBrandTemplatesCreateApiForm,
} from '../../../interface';
import { usePostBrandTemplateCreate } from '../hooks/usePostBrandTemplateCreate';
import BrandTemplateButtonsEditor from '../features/BrandTemplateButtonsEditor';

interface BrandTemplateCreateBodyProps {
  depth?: number;
}

const BrandTemplateCreateBody = ({
  depth = 2,
}: BrandTemplateCreateBodyProps) => {
  const form = useForm<PostBrandTemplatesCreateApiForm>({
    defaultValues: defaultPostBrandTemplatesCreateApiForm,
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;
  const { mutate, isPending } = usePostBrandTemplateCreate({ depth });

  const onSubmit = (data: PostBrandTemplatesCreateApiForm) => {
    // 빈 버튼 행(버튼명 없는)은 제외
    const filteredButtons = (data.templateButton ?? []).filter(
      (btn) => btn.name.trim() !== '',
    );
    mutate({
      ...data,
      templateButton: filteredButtons.length > 0 ? filteredButtons : undefined,
    });
  };

  return (
    <FormProvider {...form}>
      <Modal.Body>
        <table className="table table-bordered my_table mb-15px">
          <colgroup>
            <col style={{ width: '140px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr>
              <th className="text-center">템플릿명</th>
              <td>
                <input
                  type="text"
                  className="form-control"
                  placeholder="템플릿명"
                  {...register('templateName', { required: true })}
                />
                {errors.templateName && (
                  <span className="text-danger small">
                    템플릿명을 입력해주세요.
                  </span>
                )}
              </td>
            </tr>
            <tr>
              <th className="text-center">내용</th>
              <td>
                <textarea
                  className="form-control"
                  rows={12}
                  placeholder="템플릿 내용 (치환 변수는 #{변수명} 형태)"
                  {...register('templateContent', { required: true })}
                />
                {errors.templateContent && (
                  <span className="text-danger small">
                    내용을 입력해주세요.
                  </span>
                )}
              </td>
            </tr>
          </tbody>
        </table>

        <BrandTemplateButtonsEditor />
      </Modal.Body>
      <Modal.Footer>
        <button
          type="button"
          className="btn btn-primary w-115px btn_sm"
          onClick={handleSubmit(onSubmit)}
          disabled={isPending}
        >
          {isPending ? '저장 중...' : '생성'}
        </button>
      </Modal.Footer>
    </FormProvider>
  );
};

export default BrandTemplateCreateBody;
