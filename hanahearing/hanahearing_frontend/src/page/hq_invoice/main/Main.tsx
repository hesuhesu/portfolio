import { useEffect, useRef } from 'react';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import Filter from './features/Filter';
import List from './features/List';
import { useGetHqInvoice } from './hooks/useGetHqInvoice';
import { defaultGetHqInvoiceApiForm, GetHqInvoiceApiForm } from './interface';
import { useGetFranchise } from '../../franchise/main/hooks/useGetFranchise';
import { FormProvider, useForm } from 'react-hook-form';
import InvoiceDetailModal from './mod/InvoiceDetailModal';
import { useModal } from '../../../common/hooks/useModal';
import Header from './features/Header';
import { useFranchiseIdForFilter } from '../../../common/hooks/useFranchiseIdForFilter';

const Main = () => {
  const { handleModal } = useModal();
  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams({
    ...defaultGetHqInvoiceApiForm,
  });
  const { data: getHqInvoice } = useGetHqInvoice(searchParams);
  const { data: getFranchise } = useGetFranchise();

  const form = useForm<GetHqInvoiceApiForm>({ defaultValues: searchParams });

  const { setSearchParams } = useFranchiseIdForFilter({
    searchParams,
    setSearchParams: setSearchParamsBase,
    setFormFranchiseId: (v) =>
      form.setValue('franchiseId', v === null || v === -1 ? '' : String(v)),
    formFranchiseId: form.watch('franchiseId'),
    getFranchise: getFranchise ?? undefined,
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const etc = params.get('etc');

    if (etc && etc !== '-1' && !sessionStorage.getItem('hqInvoiceEtc')) {
      sessionStorage.setItem('hqInvoiceEtc', etc);

      handleModal({
        isOpen: true,
        className: 'my_modal',
        noHeader: true,
        modalSize: 'md',
        contents: <InvoiceDetailModal hqInvoiceId={Number(etc)} />,
        type: '',
      });
    }
  }, [location.search]);

  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams]);

  const onSubmit = (data: GetHqInvoiceApiForm) => {
    searchParamsNavigation('hq_invoice', { ...data, pageNo: 1 }, false);
    setSearchParams(
      (prev) => ({ ...prev, ...data, pageNo: '1' }) as typeof prev,
    );
  };

  return (
    <FormProvider {...form}>
      <Header getFranchise={getFranchise} onSubmit={onSubmit} />
      <Filter onSubmit={onSubmit} getFranchise={getFranchise} />
      <List
        data={getHqInvoice}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        getFranchise={getFranchise}
      />
    </FormProvider>
  );
};

export default Main;
