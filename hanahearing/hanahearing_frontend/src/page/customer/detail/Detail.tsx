import DetailLeft from './left/DetailLeft';
import DetailMiddle from './middle/DetailMiddle';
import DetailRight from './right/DetailRight';
import { CustomerDetailCommonDataProvider } from './features/CustomerDetailCommonDataProvider';
import { useGetCustomerCustomerId } from './left/default/hooks/useGetCustomerCustomerId';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import ScrollButton from '../../../common/component/scrollButton/ScrollButton';

export default function Detail() {
  const { id: customerId } = useParams();
  const { data: getCustomerCustomerId } = useGetCustomerCustomerId(
    Number(customerId) ?? null,
  );
  const [editMode, setEditMode] = useState<boolean>(false);

  // 고객 상세 페이지 진입 시
  useEffect(() => {
    if (!getCustomerCustomerId) return;
    if (!getCustomerCustomerId.customerInfo) return;

    const isAlias =
      getCustomerCustomerId.customerInfo.alias &&
      getCustomerCustomerId.customerInfo.alias !== '';

    const isName =
      getCustomerCustomerId.customerInfo.name &&
      getCustomerCustomerId.customerInfo.name !== '';

    document.title =
      'ANOS' +
      (isAlias
        ? ` [${getCustomerCustomerId.customerInfo.alias}]`
        : isName
          ? ` [${getCustomerCustomerId.customerInfo.name}]`
          : '');

    return () => {
      document.title = 'ANOS';
    };
  }, [getCustomerCustomerId]);

  // 모달 퍼블리싱이 이상한 경우:
  // Ahmed가 퍼블리싱 할 때 Modal의 size를 md로 설정하고 jsx에서 퍼블리싱 했는데,
  // tsx에서는 react-bootstrap 모달의 size에 md가 없기 때문에 오류가 발생
  // 이에 따라 size를 제거해서 발생하는 현상일 수 있으므로, 원본 퍼블리싱과 비교할 것
  return (
    <>
      <ScrollButton />
      <h3 className="page_title mb-20px">고객 조회</h3>
      <div className="custinq_wrapper minw-1625px">
        {/*
          1. 좌측, 중간, 우측 섹션에서 url query로 관리할 parameter들을 통합한 data provider
          2. customerId(고객 id)는 이 data에 세팅하지 않고 useParams를 통해 사용
          3. url에 표시하고 싶지 않은 필드명은 paramExcludeKeys 리스트에 추가
          4. defaultNavigateUrl: 해당 Provider의 commonDataNavigation를 통해 navigate할 기본 url,
             defaultNavigateUrl의 path parameter에 사용하거나, 사용하지 않을 수 있음
             (기본 navigate url을 일원화 하기 위한 항목)
        */}
        <CustomerDetailCommonDataProvider
          paramExcludeKeys={['customerId']}
          defaultNavigateUrl={'customer/management'}
        >
          <DetailLeft
            getCustomerCustomerId={getCustomerCustomerId}
            editMode={editMode}
            setEditMode={setEditMode}
          />
          <DetailMiddle getCustomerCustomerId={getCustomerCustomerId} />
          <DetailRight
            getCustomerCustomerId={getCustomerCustomerId}
            editMode={editMode}
          />
        </CustomerDetailCommonDataProvider>
      </div>
    </>
  );
}
