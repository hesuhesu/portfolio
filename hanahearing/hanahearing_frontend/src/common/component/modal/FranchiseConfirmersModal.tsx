import dayjs from 'dayjs';
import {
  FranchiseParticipantData,
  FranchiseConfirmersModalConfig,
} from '../../types/franchiseConfirmers';

type Props = {
  participants: FranchiseParticipantData[];
  config: FranchiseConfirmersModalConfig;
};

const FranchiseConfirmersModal = ({ participants, config }: Props) => {
  const {
    columnLabel = '확인 시각',
    emptyMessage = '확인자가 없습니다',
    formatDate = false,
  } = config;

  const getRoleBadgeClass = (role: string) =>
    role === '2'
      ? 'pill_status m-auto h-30px color-4'
      : 'pill_status m-auto h-30px color-5';

  const formatTimestamp = (timestamp: string) =>
    formatDate && timestamp
      ? dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss')
      : timestamp || '-';

  return (
    <div className="p-3">
      <table className="table table-sm my_table table-bordered mw-unset">
        <thead>
          <tr>
            <th>역할</th>
            <th>이름</th>
            <th>{columnLabel}</th>
          </tr>
        </thead>
        <tbody>
          {participants?.length === 0 ? (
            <tr>
              <td colSpan={3} className="text-center">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            participants?.map((item) => (
              <tr key={item.userId}>
                <td>
                  <span className={getRoleBadgeClass(item.role)}>
                    {item.roleLabel}
                  </span>
                </td>
                <td className="text-center">{item.userName}</td>
                <td>{formatTimestamp(item.timestamp)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default FranchiseConfirmersModal;
