import React, { useEffect, useRef, useState } from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import List from './features/List';
import {
  defaultGetCustomerApiForm,
  GetCustomerApiForm,
} from '../../../../page/customer/management/interface';
import { useGetCustomer } from '../../../../page/customer/management/hooks/useGetCustomer';
import { useGetFranchiseUserIdFranchise } from '../../../../page/franchise/main/hooks/useGetFranchiseUserIdFranchise';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../state';
import { FormProvider, useForm } from 'react-hook-form';
import Filter from './features/Filter';

interface Props {
  toggle: {
    showCustomer: boolean;
    setShowCustomer: React.Dispatch<React.SetStateAction<boolean>>;
  };
}

const Customer = ({ toggle }: Props) => {
  const ALL_FRANCHISE_ID = 9999;
  const jwt = useAtomValue(jwtInfo);
  const [searchParams, setSearchParams] = useState<GetCustomerApiForm>({
    ...defaultGetCustomerApiForm,
    franchiseId: ALL_FRANCHISE_ID,
    all: true,
  });
  const { data: getCustomer } = useGetCustomer(searchParams, {
    enabled: !!toggle?.showCustomer,
  });
  const { data: getFranchiseUserIdFranchise } = useGetFranchiseUserIdFranchise(
    Number(jwt?.userId),
  );

  const form = useForm<GetCustomerApiForm>({
    defaultValues: {
      ...searchParams,
    },
  });

  const onSubmit = (data: GetCustomerApiForm) => {
    const selectedId = Number(data.franchiseId);
    const isAllSelected = selectedId === ALL_FRANCHISE_ID;
    setSearchParams({
      ...data,
      franchiseId: selectedId,
      all: isAllSelected ? true : undefined,
      right: true,
      pageNo: 1,
    });
  };

  useEffect(() => {
    if (!toggle?.showCustomer) return;

    const initialParams: GetCustomerApiForm = {
      ...defaultGetCustomerApiForm,
      franchiseId: ALL_FRANCHISE_ID,
      all: true,
      right: true,
      pageNo: 1,
    };

    setSearchParams(initialParams);
    form.reset(initialParams);
  }, [toggle?.showCustomer]);

  return (
    // <Offcanvas
    //   className="my_canvas canvas4 w-573 my_sidebar_573"
    //   show={toggle?.showAnnouncement}
    //   onHide={() => toggle?.setShowAnnouncement((prev) => !prev)}
    //   placement={'end'}
    //   backdrop={false}
    // >
    <Offcanvas
      className="my_canvas canvas4 w-573 my_sidebar_573 z-index-9999"
      show={toggle?.showCustomer}
      onHide={() => toggle?.setShowCustomer((prev) => !prev)}
      placement="end"
      backdrop={false} // ✅ 배경 클릭 방지
      scroll={true} // ✅ 내부 스크롤 허용
      enforceFocus={false} // ✅ focus 강제 제어 끔 (중요!)
      autoFocus={false} // ✅ 열릴 때 자동 포커스 방지
      restoreFocus={false} // ✅ 닫힐 때 focus 복구 안 함
    >
      <Offcanvas.Header closeButton style={{ backgroundColor: '#1D2E5D' }}>
        <Offcanvas.Title>
          <img
            className="me-15px"
            src={process.env.PUBLIC_URL + '/assets/icons/search_img.svg'}
            alt="고객조회 icon"
          />
          고객조회
        </Offcanvas.Title>
      </Offcanvas.Header>
      <div style={{ paddingTop: '0' }}>
        <FormProvider {...form}>
          <Filter
            onSubmit={onSubmit}
            getFranchise={getFranchiseUserIdFranchise}
          />
          <List
            getCustomer={getCustomer}
            searchParams={searchParams}
            setSearchParams={setSearchParams}
          />
        </FormProvider>
      </div>
    </Offcanvas>
  );
};

export default Customer;
