/**
 * @file 위험도 등급 설정 목록
 * @description GET/PUT /api/rules/danger-degrees
 */
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { useGetRulesDangerDegrees } from '../../../../hooks/공통룰관리/useGetRulesDangerDegrees';
import { usePutRulesDangerDegrees } from '../../../../hooks/공통룰관리/usePutRulesDangerDegrees';
import {
  DEGREE_META,
  defaultRiskLevelSettingForm,
  getDegreeFormKeys,
  mapDangerDegreesToForm,
  mapFormToDangerDegreesItems,
  RiskLevelSettingForm,
} from '../hooks/riskLevelForm';

const List = () => {
  const { register, handleSubmit, reset } = useForm<RiskLevelSettingForm>({
    defaultValues: defaultRiskLevelSettingForm,
  });

  const { data: dangerDegrees, isFetched } = useGetRulesDangerDegrees({});
  const { mutate: putDangerDegrees, isPending } = usePutRulesDangerDegrees(1);

  useEffect(() => {
    if (!isFetched) return;
    reset(mapDangerDegreesToForm(dangerDegrees));
  }, [dangerDegrees, isFetched, reset]);

  const onSubmit = (form: RiskLevelSettingForm) => {
    putDangerDegrees({
      items: mapFormToDangerDegreesItems(form),
    });
  };

  return (
    <>
      <section className='contents_sec maxw-1200px'>
        <div className='contents_header'>
          <p className='c_header_title'>위험도 등급 설정</p>
        </div>
        <div className='contents_sec_main'>
          <div className='grid_2_wrap g-20px'>
            {DEGREE_META.map(({ degree, cardClass, title }) => {
              const keys = getDegreeFormKeys(degree);
              if (!keys) return null;

              return (
                <article
                  key={degree}
                  className={`risk_level_card ${cardClass}`}
                >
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
            <TotalBtn
              btnText='저장'
              className='color1'
              disabled={isPending}
              onClick={handleSubmit(onSubmit)}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default List;
