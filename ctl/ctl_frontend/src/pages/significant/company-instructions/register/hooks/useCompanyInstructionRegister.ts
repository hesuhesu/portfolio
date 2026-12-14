/**
 * @file 업체 지시사항 등록 hook
 * @description 폼 제출 → POST · 목록 invalidate · 목록 이동
 * @apis POST /api/specials/company-instructions
 */
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { usePostSpecialsCompanyInstructions } from '../../../../../hooks/업체지시사항/usePostSpecialsCompanyInstructions';
import {
  defaultPostSpecialsCompanyInstructionsApiForm,
  type PostSpecialsCompanyInstructionsApiForm,
} from '../../../../../interfaces/업체지시사항';
import { COMPANY_INSTRUCTIONS_QUERY_KEY } from '../../utils/companyInstructionsUtils';

/** 등록 폼·mutation 조립 */
export const useCompanyInstructionRegister = () => {
  const qc = useQueryClient();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: postInstruction, isPending } =
    usePostSpecialsCompanyInstructions(1);

  const form = useForm<PostSpecialsCompanyInstructionsApiForm>({
    defaultValues: defaultPostSpecialsCompanyInstructionsApiForm,
  });

  const invalidateList = () => {
    qc.invalidateQueries({ queryKey: [COMPANY_INSTRUCTIONS_QUERY_KEY] });
  };

  const handleSubmit = form.handleSubmit((data) => {
    postInstruction(data, {
      onSuccess: (res) => {
        if (res?.data?.code !== '0000') return;
        invalidateList();
        goToNavigation('significant/company-instructions', {}, false);
      },
    });
  });

  const handleCancel = () => {
    goToNavigation('significant/company-instructions', {}, false);
  };

  return {
    form,
    handleSubmit,
    handleCancel,
    isPending,
  };
};
