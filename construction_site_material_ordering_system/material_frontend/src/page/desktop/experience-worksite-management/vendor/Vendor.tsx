import { useRef } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useExperienceGetVendor } from '../_local/worksiteLocalHooks';
import {
  defaultGetVendorApiForm,
  GetVendorApiForm,
} from '../../../../interface/vendor';
import Filter from './features/Filter';
import List from './features/List';

const Vendor = () => {
  const { id } = useParams<{ id: string }>();
  const { searchParams, searchParamsNavigation } =
    useDynamicSearchParams<GetVendorApiForm>(
      {
        ...defaultGetVendorApiForm,
        siteId: Number(id),
      },
      ['pageNo'],
    );
  const form = useForm<GetVendorApiForm>({ defaultValues: searchParams });

  const { data: getVendor, refetch } = useExperienceGetVendor(searchParams);

  const prevParamsRef = useRef(searchParams);

  const onSubmit = (data: GetVendorApiForm) => {
    const next = { ...data, pageNo: 1 };

    const isSame =
      JSON.stringify(prevParamsRef.current) === JSON.stringify(next);

    searchParamsNavigation(
      `experience-worksite-management/vendor/${id}`,
      next,
      true,
    );

    if (isSame) {
      refetch();
    }

    prevParamsRef.current = next;
  };

  return (
    <FormProvider {...form}>
      <div className='main_contents_sec'>
        <Filter onSubmit={onSubmit} />
        <List getVendor={getVendor} />
      </div>
    </FormProvider>
  );
};

export default Vendor;
