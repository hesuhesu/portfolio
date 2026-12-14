export interface DefaultTableType {
  title?: string;
  content?: string;
  iconType?: number;
  show?: boolean;
  onClose?: () => void;
  logic?: () => void;
}
