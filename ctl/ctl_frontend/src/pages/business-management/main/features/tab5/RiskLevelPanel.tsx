/**
 * @file 업체관리 Tab5 — 위험도 등급 설정
 * @description GET/PUT /api/company/{companyId}/rules/danger-degrees
 */
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import { useGetCompanyCompanyIdRulesDangerDegrees } from '../../../../../hooks/룰관리/useGetCompanyCompanyIdRulesDangerDegrees';
import { usePutCompanyCompanyIdRulesDangerDegrees } from '../../../../../hooks/룰관리/usePutCompanyCompanyIdRulesDangerDegrees';
import { GetCompanyCompanyIdRulesDangerDegreesForm } from '../../../../../interfaces/룰관리';
import { useMenuPermission } from '../../../../../common/hooks/useMenuPermission';

const DEGREE_META = [
  {
    degree: 'D0',
    cardClass: 'green',
    title: '특이사항 없음',
  },
  {
    degree: 'D1',
    cardClass: 'blue',
    title: 'User 검토',
  },
  {
    degree: 'D2',
    cardClass: 'orange',
    title: '팀장 승인',
  },
  {
    degree: 'D3',
    cardClass: 'red',
    title: '관리자 승인',
  },
] as const;

type RiskLevelForm = {
  d0ScoreMax: string;
  d0Weight: string;
  d1ScoreMax: string;
  d1Weight: string;
  d2ScoreMax: string;
  d2Weight: string;
  d3ScoreMax: string;
  d3Weight: string;
};

const defaultRiskLevelForm: RiskLevelForm = {
  d0ScoreMax: '',
  d0Weight: '',
  d1ScoreMax: '',
  d1Weight: '',
  d2ScoreMax: '',
  d2Weight: '',
  d3ScoreMax: '',
  d3Weight: '',
};

const degreeToFormKeys: Record<
  string,
  { score: keyof RiskLevelForm; weight: keyof RiskLevelForm }
> = {
  D0: { score: 'd0ScoreMax', weight: 'd0Weight' },
  D1: { score: 'd1ScoreMax', weight: 'd1Weight' },
  D2: { score: 'd2ScoreMax', weight: 'd2Weight' },
  D3: { score: 'd3ScoreMax', weight: 'd3Weight' },
};

const mapApiToForm = (
  items: GetCompanyCompanyIdRulesDangerDegreesForm[] | undefined,
): RiskLevelForm => {
  const form = { ...defaultRiskLevelForm };
  const list = Array.isArray(items) ? items : items ? [items] : [];

  list.forEach((item) => {
    const degree = item.degree ?? '';
    const keys = degreeToFormKeys[degree];
    if (!keys) return;
    form[keys.score] =
      item.scoreBoundary != null ? String(item.scoreBoundary) : '';
    form[keys.weight] =
      item.weightBoundary != null ? String(item.weightBoundary) : '';
  });

  return form;
};

const RiskLevelPanel = ({ companyId }: { companyId: number }) => {
  const { canEdit } = useMenuPermission(9);

  const { register, handleSubmit, reset } = useForm<RiskLevelForm>({
    defaultValues: defaultRiskLevelForm,
  });

  const { data: dangerDegrees, isFetched } =
    useGetCompanyCompanyIdRulesDangerDegrees({
      companyId: String(companyId),
    });

  const { mutate: putDangerDegrees, isPending } =
    usePutCompanyCompanyIdRulesDangerDegrees(1);

  useEffect(() => {
    if (!isFetched) return;
    reset(mapApiToForm(dangerDegrees));
  }, [dangerDegrees, isFetched, reset]);

  const onSubmit = (form: RiskLevelForm) => {
    putDangerDegrees({
      companyId: String(companyId),
      items: DEGREE_META.map(({ degree }) => {
        const keys = degreeToFormKeys[degree];
        return {
          degree,
          scoreBoundary: form[keys.score],
          weightBoundary: form[keys.weight],
        };
      }),
    });
  };

  return (
    <section className='contents_sec maxw-1200px border'>
      <div className='contents_header'>
        <p className='c_header_title'>위험도 등급 설정</p>
      </div>
      <div className='contents_sec_main'>
        <div className='grid_2_wrap g-20px'>
          {DEGREE_META.map(({ degree, cardClass, title }) => {
            const keys = degreeToFormKeys[degree];
            return (
              <article key={degree} className={`risk_level_card ${cardClass}`}>
                <p className='lv_title'>
                  <span className='level'>{degree}</span>
                  {title}
                </p>
                <div className='table_wrap table_border'>
                  <table className='my_table col_table'>
                    <colgroup>
                      <col style={{ width: '140px' }} />
                      <col />
                    </colgroup>
                    <tbody>
                      <tr>
                        <th>Score 범위</th>
                        <td>
                          <div className='flex_row_center g-8px'>
                            <input
                              type='text'
                              className='my_input'
                              {...register(keys.score)}
                              disabled={!canEdit}
                            />
                            <span className='f-15px lh-140 t-grey nowrap'>
                              점 이하
                            </span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <th>가중치 범위</th>
                        <td>
                          <input
                            type='text'
                            className='my_input'
                            {...register(keys.weight)}
                            disabled={!canEdit}
                          />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </article>
            );
          })}
        </div>
        <div className='flex_end mt-20px'>
          {canEdit && (
            <TotalBtn
              btnText='저장'
              className='color1'
              disabled={isPending}
              onClick={handleSubmit(onSubmit)}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default RiskLevelPanel;
