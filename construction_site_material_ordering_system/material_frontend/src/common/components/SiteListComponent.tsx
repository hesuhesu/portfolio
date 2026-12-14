import { useAtom } from 'jotai';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useGetSite } from '../../hooks/site/useGetSite';
import { defaultGetSiteApiForm, GetSiteFormList } from '../../interface/site';
import { siteInfo } from '../state';
import CustomSelectUc from './selectbox/CustomSelectUc';

const SiteListComponent = () => {
  const [site, setSite] = useAtom(siteInfo);
  const { data: getSite } = useGetSite(
    {
      ...defaultGetSiteApiForm,
    },
    1,
  );

  const { reset, control, watch } = useForm<{ siteId: string }>({
    defaultValues: { siteId: '' },
  });

  const selectSite = watch('siteId');

  useEffect(() => {
    if (site) {
      reset({ siteId: String(site.siteId) });
    }
  }, [site]);

  useEffect(() => {
    if (!selectSite) {
      setSite(null);
      return;
    }

    const selected = getSite?.list?.find(
      (site: GetSiteFormList) => String(site.siteId) === selectSite,
    );
    if (selected) {
      setSite(selected);
    }
  }, [getSite, selectSite]);

  const siteList = [
    { label: '현장 선택', value: '' },
    ...(getSite?.list ?? []).map((site: GetSiteFormList) => ({
      label: site.siteName,
      value: String(site.siteId),
    })),
  ];

  return (
    <CustomSelectUc
      control={control}
      name='siteId'
      options={siteList}
      className='w-180px h-35px'
    />
  );
};

export default SiteListComponent;
