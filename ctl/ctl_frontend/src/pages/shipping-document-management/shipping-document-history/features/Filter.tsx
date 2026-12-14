import SearchFilterActions from '../../../../common/components/button/SearchFilterActions';
import CustomSelectPublish from '../../../../publish/common/components/selectbox/CustomSelectPublish';

/**
 * 선적서류 내역 필터 스텁
 * @description 현재 ShippingDocumentHistory에서 미사용(주석). 재활성 시 onReset 연결
 */
const Filter = ({ onReset }: { onReset?: () => void }) => {
  return (
    <section className='filter_sec mb-20px'>
      <CustomSelectPublish
        options={[{ value: 'option1', label: '1개월' }]}
        defaultValue='option1'
        className='w-160px'
        selectLabel='기간'
      />
      <SearchFilterActions
        searchType='button'
        onSearch={() => undefined}
        onReset={onReset ?? (() => undefined)}
      />
    </section>
  );
};

export default Filter;
