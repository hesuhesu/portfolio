import React from 'react';
import { useTranslation } from 'react-i18next';


const NoContentList = () => {

  const { t } = useTranslation();
  
  return (
    <div className="no_notices">
      <div className="no_notices_icon">
        <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/edit_contained_icon.png`} alt="" />
      </div>
      <h4>{t('noInquiryHistory')}</h4>
    </div>
  );
};

export default NoContentList;
