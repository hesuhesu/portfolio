import React, { createContext, useContext } from 'react';
import {
  CustomerDetailCommonDataType,
  defaultCustomerDetailCommonData,
} from '../interface';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';

interface CustomerDetailCommonDataContextType {
  commonData: CustomerDetailCommonDataType;
  setCommonData: React.Dispatch<
    React.SetStateAction<CustomerDetailCommonDataType>
  >;
  commonDataNavigation: (
    path: string,
    queryObj: Partial<Record<string, any>>,
    replace?: boolean,
    state?: any,
  ) => any;
  defaultNavigateUrl: string;
}

const CustomerDetailCommonDataContext =
  createContext<CustomerDetailCommonDataContextType | null>(null);

export const useCustomerDetailCommonData = () => {
  const context = useContext(CustomerDetailCommonDataContext);
  if (!context) {
    throw new Error(
      'useCustomerDetailCommonData must be used within a CustomerDetailCommonDataProvider',
    );
  }
  return context;
};

export const CustomerDetailCommonDataProvider: React.FC<{
  children: React.ReactNode;
  defaultNavigateUrl?: string;
  paramExcludeKeys?: string[];
}> = ({ children, defaultNavigateUrl = '', paramExcludeKeys = [] }) => {
  const {
    searchParams: commonData,
    setSearchParams: setCommonData,
    searchParamsNavigation: commonDataNavigation,
  } = useDynamicSearchParams<CustomerDetailCommonDataType>(
    defaultCustomerDetailCommonData,
    paramExcludeKeys,
  );

  return (
    <CustomerDetailCommonDataContext.Provider
      value={{
        commonData,
        setCommonData,
        commonDataNavigation,
        defaultNavigateUrl: defaultNavigateUrl,
      }}
    >
      {children}
    </CustomerDetailCommonDataContext.Provider>
  );
};
