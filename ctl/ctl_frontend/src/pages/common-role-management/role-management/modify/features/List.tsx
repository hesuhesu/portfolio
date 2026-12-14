import { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { usePutRules } from '../../../../../hooks/공통룰관리/usePutRules';
import {
  defaultPutRulesApiForm,
  PutRulesApiForm,
} from '../../../../../interfaces/공통룰관리';
import { buildPutRulesFormFromDetail } from '../../hooks/buildCommonRuleForm';
import { useCommonRuleById } from '../../hooks/useCommonRuleById';
import { useMenuPermission } from '../../../../../common/hooks/useMenuPermission';

const List = () => {
  const { id } = useParams<{ id: string }>();

  const { canEdit } = useMenuPermission(8);
  const { goToNavigation } = useGoToNavigation();
  const { rule, isFetched } = useCommonRuleById(id);
  const { mutate: putRules, isPending } = usePutRules(1);

  const { register, handleSubmit, reset } = useForm<PutRulesApiForm>({
    defaultValues: defaultPutRulesApiForm,
  });

  const initialFormSyncedRef = useRef(false);
  useEffect(() => {
    if (!isFetched || !rule || initialFormSyncedRef.current) return;
    initialFormSyncedRef.current = true;
    reset(buildPutRulesFormFromDetail(rule));
  }, [isFetched, rule, reset]);

  const handleCancel = () => {
    goToNavigation(
      `common-role-management/role-management/detail/${id}`,
      {},
      false,
    );
  };

  const onSubmit = (data: PutRulesApiForm) => {
    putRules(
      { ...data, id: String(id ?? data.id) },
      {
        onSuccess: () => {
          goToNavigation(
            `common-role-management/role-management/detail/${id}`,
            {},
            false,
          );
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='contents_sec maxw-1200px'>
        <div className='contents_header'>
          <p className='c_header_title'>룰 수정</p>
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
                  <td>
                    <input
                      type='text'
                      className='my_input'
                      {...register('ruleId', { required: true })}
                    />
                  </td>
                </tr>
                <tr>
                  <th>Condition</th>
                  <td>
                    <input
                      type='text'
                      className='my_input'
                      {...register('condition', { required: true })}
                    />
                  </td>
                </tr>
                <tr>
                  <th>Risk Score</th>
                  <td>
                    <input
                      type='text'
                      className='my_input'
                      {...register('riskScore', { required: true })}
                    />
                  </td>
                </tr>
                <tr>
                  <th>Weight</th>
                  <td>
                    <input
                      type='text'
                      className='my_input'
                      {...register('weight', { required: true })}
                    />
                  </td>
                </tr>
                <tr className='ver_top'>
                  <th>상세</th>
                  <td className='ptb-4px'>
                    <textarea
                      className='my_textarea board minh-72px'
                      {...register('detail')}
                    />
                  </td>
                </tr>
                <tr className='ver_top'>
                  <th>목적</th>
                  <td className='ptb-4px'>
                    <textarea
                      className='my_textarea board minh-72px'
                      {...register('purpose')}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className='flex_end g-10px mt-20px'>
            <TotalBtn
              btnText='취소'
              className='lightgrey'
              onClick={handleCancel}
            />
            {canEdit && (
              <TotalBtn
                btnText='저장'
                className='color1'
                type='submit'
                disabled={isPending}
                onClick={handleSubmit(onSubmit)}
              />
            )}
          </div>
        </div>
      </section>
    </form>
  );
};

export default List;
