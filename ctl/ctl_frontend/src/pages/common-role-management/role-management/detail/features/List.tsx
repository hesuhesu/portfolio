import { useParams } from 'react-router-dom';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { formatNumberComma } from '../../../../../common/utils/format';
import { useDeleteRulesId } from '../../../../../hooks/공통룰관리/useDeleteRulesId';
import { useCommonRuleById } from '../../hooks/useCommonRuleById';
import { useMenuPermission } from '../../../../../common/hooks/useMenuPermission';

const List = () => {
  const { id } = useParams<{ id: string }>();

  const { canEdit, canDelete } = useMenuPermission(8);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { rule } = useCommonRuleById(id);
  const { mutate: deleteRules, isPending } = useDeleteRulesId(1);

  const handleDelete = () => {
    handleModal({
      isOpen: true,
      contents: '해당 룰을 삭제하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        if (id == null) return;
        deleteRules(
          { id },
          {
            onSuccess: () => {
              goToNavigation(
                'common-role-management/role-management',
                {},
                false,
              );
            },
          },
        );
      },
    });
  };

  const handleModify = () => {
    goToNavigation(
      `common-role-management/role-management/modify/${id}`,
      {},
      false,
    );
  };

  return (
    <section className='contents_sec maxw-1200px'>
      <div className='contents_header'>
        <p className='c_header_title'>룰 상세</p>
      </div>
      <div className='contents_sec_main'>
        <div className='table_wrap table_border'>
          <table className='my_table col_table'>
            <colgroup>
              <col style={{ width: '140px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>Rule ID</th>
                <td>{rule?.ruleId ?? '-'}</td>
              </tr>
              <tr>
                <th>Condition</th>
                <td>{rule?.condition ?? '-'}</td>
              </tr>
              <tr>
                <th>Risk Score</th>
                <td>{formatNumberComma(rule?.riskScore)}</td>
              </tr>
              <tr>
                <th>Weight</th>
                <td>{formatNumberComma(rule?.weight)}</td>
              </tr>
              <tr className='ver_top'>
                <th>상세</th>
                <td className='ptb-4px'>{rule?.detail ?? '-'}</td>
              </tr>
              <tr className='ver_top'>
                <th>목적</th>
                <td className='ptb-4px'>{rule?.purpose ?? '-'}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className='flex_end g-10px mt-20px'>
          {canDelete && (
            <TotalBtn
              btnText='삭제'
              className='red'
              disabled={isPending}
              onClick={handleDelete}
            />
          )}
          {canEdit && (
            <TotalBtn btnText='수정' className='grey1' onClick={handleModify} />
          )}
        </div>
      </div>
    </section>
  );
};

export default List;
