/**
 * @file 승인 문서 상세 — 결재자·이탈 Rule 사유·긴급·요청/승인 액션 조립
 * @description viewerType·status에 따라 POST request / approve / emergency 분기
 */
import { useEffect, useMemo, useState } from 'react';
import { useGetApprovalDocumentsId } from '../../../../../hooks/승인처리/useGetApprovalDocumentsId';
import { useGetApprovalDocumentsIdMembers } from '../../../../../hooks/승인처리/useGetApprovalDocumentsIdMembers';
import { usePostApprovalDocumentsIdApprove } from '../../../../../hooks/승인처리/usePostApprovalDocumentsIdApprove';
import { usePostApprovalDocumentsIdRequest } from '../../../../../hooks/승인처리/usePostApprovalDocumentsIdRequest';
import {
  GetApprovalDocumentsIdFormOutOfRangeRules,
  PostApprovalDocumentsIdRequestApiFormOutOfRangeRuleReasons,
} from '../../../../../interfaces/승인처리';
import {
  calcApprovalRuleScores,
  getApproverMemberOptions,
} from './approvalProcessingDisplay';
import { useApprovalEmergencyMarkAction } from './useApprovalEmergencyMarkAction';

type UseApprovalProcessingDetailParams = {
  documentId: number;
  canEdit: boolean;
};

/** 상세 패널 로컬 폼·mutation 조립 */
export const useApprovalProcessingDetail = ({
  documentId,
  canEdit,
}: UseApprovalProcessingDetailParams) => {
  const { data: detail } = useGetApprovalDocumentsId({ id: documentId });
  const { data: members } = useGetApprovalDocumentsIdMembers({
    id: documentId,
  });
  const { mutate: postRequest, isPending: isRequestPending } =
    usePostApprovalDocumentsIdRequest();
  const { mutate: postApprove, isPending: isApprovePending } =
    usePostApprovalDocumentsIdApprove();
  const { confirmMarkEmergency, isEmergencyPending } =
    useApprovalEmergencyMarkAction();

  const [isEmergency, setIsEmergency] = useState(false);
  const [approverMemberId, setApproverMemberId] = useState('');
  const [ruleReasons, setRuleReasons] = useState<Record<string, string>>({});

  const viewerType = detail?.viewerType ?? 'NONE';
  const status = detail?.status ?? '';
  const outOfRangeRules = detail?.outOfRangeRules ?? [];
  const isAlreadyEmergency = Boolean(detail?.isEmergency);

  const isUploaderWaiting =
    canEdit && viewerType === 'UPLOADER' && status === 'WAITING';
  const isUploaderRequest =
    canEdit && viewerType === 'UPLOADER' && status === 'REQUEST';
  const isApproverRequest =
    canEdit && viewerType === 'APPROVER' && status === 'REQUEST';

  const approverOptions = useMemo(
    () => getApproverMemberOptions(members),
    [members],
  );

  const ruleScores = useMemo(
    () => calcApprovalRuleScores(outOfRangeRules),
    [outOfRangeRules],
  );

  // 문서 변경·상세 refetch 시 폼 초기화 — 결재자·사유·긴급 여부 반영
  useEffect(() => {
    if (!detail) return;

    setIsEmergency(isUploaderWaiting ? false : Boolean(detail.isEmergency));
    setApproverMemberId(
      detail.approver?.id != null ? String(detail.approver.id) : '',
    );

    const initialReasons: Record<string, string> = {};
    (detail.outOfRangeRules ?? []).forEach((item) => {
      const rulePk = item.rule?.id;
      if (rulePk != null && item.reason) {
        initialReasons[String(rulePk)] = item.reason;
      }
    });
    setRuleReasons(initialReasons);
  }, [documentId, detail, isUploaderWaiting]);

  const handleRuleReasonChange = (
    rulePk: number | undefined,
    value: string,
  ) => {
    if (rulePk == null) return;
    setRuleReasons((prev) => ({ ...prev, [String(rulePk)]: value }));
  };

  const buildOutOfRangeRuleReasons =
    (): PostApprovalDocumentsIdRequestApiFormOutOfRangeRuleReasons[] =>
      outOfRangeRules
        .map((item) => {
          const rulePk = item.rule?.id;
          if (rulePk == null) return null;
          return {
            ruleId: String(rulePk),
            reason: (ruleReasons[String(rulePk)] ?? '').trim(),
          };
        })
        .filter(
          (
            item,
          ): item is PostApprovalDocumentsIdRequestApiFormOutOfRangeRuleReasons =>
            item !== null,
        );

  const handleSubmit = () => {
    if (isUploaderWaiting) {
      if (!approverMemberId) return;
      postRequest({
        id: documentId,
        approverMemberId,
        isEmergency,
        outOfRangeRuleReasons: buildOutOfRangeRuleReasons(),
      });
      return;
    }

    if (isApproverRequest) {
      postApprove({ id: documentId });
    }
  };

  const handleEmergencySubmit = () => {
    if (!isUploaderRequest || isAlreadyEmergency || !isEmergency) return;
    confirmMarkEmergency(documentId);
  };

  const submitLabel = isUploaderWaiting
    ? '승인 요청'
    : isApproverRequest
      ? '승인'
      : '';

  const showSubmitButton = isUploaderWaiting || isApproverRequest;
  // REQUEST + 이미 긴급 — API에 해제 없음, 체크박스·버튼 대신 alert만 표시
  const showEmergencyCheckbox =
    isUploaderWaiting || (isUploaderRequest && !isAlreadyEmergency);
  const showEmergencySubmitButton =
    isUploaderRequest && !isAlreadyEmergency && isEmergency;
  const isSubmitPending = isRequestPending || isApprovePending;

  const selectedApproverLabel =
    approverOptions.find((option) => option.value === approverMemberId)
      ?.label ??
    (detail?.approver
      ? `${detail.approver.name ?? ''}${detail.approver.position ? `(${detail.approver.position})` : ''}`
      : '');

  return {
    detail,
    outOfRangeRules,
    ruleScores,
    isEmergency,
    setIsEmergency,
    approverMemberId,
    setApproverMemberId,
    approverOptions,
    selectedApproverLabel,
    ruleReasons,
    handleRuleReasonChange,
    isUploaderWaiting,
    showApproverSelect: isUploaderWaiting,
    showApproverLine: !isUploaderWaiting && !!detail?.approver,
    showEmergencyCheckbox,
    showEmergencySubmitButton,
    showSubmitButton,
    submitLabel,
    handleSubmit,
    handleEmergencySubmit,
    isSubmitPending,
    isEmergencyPending,
    getRuleReason: (item: GetApprovalDocumentsIdFormOutOfRangeRules) => {
      const rulePk = item.rule?.id;
      if (rulePk == null) return '';
      return ruleReasons[String(rulePk)] ?? item.reason ?? '';
    },
    canEditRuleReason: isUploaderWaiting,
  };
};
