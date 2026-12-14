import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { siteInfo } from '../../../../../common/state';
import { useExperienceGetMaterialLatestUpdateList } from '../../_local/materialRegisterExperienceHooks';
import { GetMaterialLatestUpdateListForm } from '../../../../../interface/material';

const Filter = () => {
  const site = useAtomValue(siteInfo);
  const { goToNavigation } = useGoToNavigation();

  const { data: getMaterialLatestUpdateList } = useExperienceGetMaterialLatestUpdateList(
    site?.siteId ?? null,
  );
  const materialLatestTopTwo = [...(getMaterialLatestUpdateList ?? [])]
    .sort((a, b) => dayjs(b.updatedAt).valueOf() - dayjs(a.updatedAt).valueOf())
    .slice(0, 2);

  return (
    <>
      <section className='flex_row_between_center mb-16px'>
        <div className='tab_wrap'>
          <button
            className={`tab-btn`}
            onClick={() =>
              goToNavigation('experience-material-register/tab-1', {}, false)
            }
          >
            자재 data
          </button>
          <button
            className={`tab-btn active`}
            onClick={() =>
              goToNavigation('experience-material-register/tab-2', {}, false)
            }
          >
            검색실패
          </button>
        </div>

        <ul className='material_data_alarm'>
          {materialLatestTopTwo.map((item: GetMaterialLatestUpdateListForm) => {
              return (
                <li key={`${item.updaterName}-${item.updatedAt}-${item.status}`}>
                  <p>
                    자재 DATA가{' '}
                    {Number(item.status) === 1
                      ? '업로드'
                      : Number(item.status) === 2
                        ? '수정'
                        : '-'}
                    되었습니다.
                  </p>
                  <span>{item.updaterName}</span>
                  <span className='w-160px'>
                    {item.updatedAt
                      ? dayjs(item.updatedAt).format('YYYY-MM-DD HH:mm')
                      : '-'}
                  </span>
                </li>
              );
          })}
          {/* <li>
                    <p>자재 DATA가 업로드 되었습니다.</p>
                    <span>홍길동</span>
                    <span>2025-10-23 15:00:00</span>
                  </li>
                  <li>
                    <p>자재 DATA가 수정 되었습니다.</p>
                    <span>홍길동</span>
                    <span>2025-10-23 15:00:00</span>
                  </li> */}
        </ul>
      </section>
    </>
  );
};

export default Filter;
