/**
 * Generic interface for franchise participants/confirmers
 * Used by both Notice and Survey domains
 */
export interface FranchiseParticipantData {
  franchiseId?: number;
  userId: number;
  userName: string;
  role: string;
  roleLabel: string;
  timestamp: string; // Generic timestamp field (confirmedAt or participatedAt)
}

/**
 * Configuration for customizing the modal display
 */
export interface FranchiseConfirmersModalConfig {
  centerName: string;
  columnLabel?: string; // Default: "확인 시각"
  emptyMessage?: string; // Default: "확인자가 없습니다"
  formatDate?: boolean; // If true, format with dayjs; if false, use raw string
}
