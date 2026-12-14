import { ConfirmerData } from '../../page/board/announcement/interface';
import { SurveyParticipantData } from '../../page/board/survey/interface';
import { FranchiseParticipantData } from '../types/franchiseConfirmers';

/**
 * Convert ConfirmerData to generic FranchiseParticipantData
 */
export const adaptConfirmerData = (
  confirmer: ConfirmerData,
): FranchiseParticipantData => ({
  franchiseId: confirmer.franchiseId,
  userId: confirmer.userId,
  userName: confirmer.userName,
  role: confirmer.role,
  roleLabel: confirmer.roleLabel,
  timestamp: confirmer.confirmedAt,
});

/**
 * Convert SurveyParticipantData to generic FranchiseParticipantData
 */
export const adaptSurveyParticipantData = (
  participant: SurveyParticipantData,
): FranchiseParticipantData => ({
  franchiseId: participant.franchiseId,
  userId: participant.userId,
  userName: participant.userName,
  role: participant.role,
  roleLabel: participant.roleLabel,
  timestamp: participant.participatedAt,
});
