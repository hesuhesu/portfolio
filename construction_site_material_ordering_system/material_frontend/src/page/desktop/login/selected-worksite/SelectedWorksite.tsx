import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { usePostSiteEnterSite } from '../../../../hooks/site/usePostSiteEnterSite';
import { GetSiteFormList } from '../../../../interface/site';
import SiteSearchModal from './mod/SiteSearchModal';
import TeamSearchModal from './mod/TeamSearchModal';

const SelectedWorksite = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [site, setSite] = useState<GetSiteFormList | null>(null);

  useEffect(() => {
    // 화면 랜더링 되자말자 바로 오픈

    if (localStorage.getItem('material_accessToken')) {
      handleModal({
        isOpen: true,
        className: 'm_sm',
        title: '현장 검색',
        contents: <SiteSearchModal setSite={setSite} />,
        type: '',
        depth: 1,
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: '회원가입이 필요한 서비스입니다.\n로그인 페이지로 이동합니다.',
      type: 'alert',
      closeAction: () => {
        goToNavigation('login', {}, true);
      },
    });
  }, []);

  // 현장 검색
  const handleSiteSearchModal = () => {
    handleModal({
      isOpen: true,
      className: 'm_sm',
      title: '현장 검색',
      contents: <SiteSearchModal setSite={setSite} />,
      type: '',
      depth: 1,
    });
  };

  // 팀 검색
  const handleTeamSearchModal = () => {
    if (!site) {
      handleModal({
        isOpen: true,
        contents: '현장을 먼저 선택해주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    handleModal({
      isOpen: true,
      className: 'm_sm',
      title: '팀 검색',
      contents: <TeamSearchModal siteId={site.siteId} />,
      type: '',
      depth: 1,
    });
  };

  // site 등록
  const { register, getValues } = useForm<{
    job: string;
    siteId: number | null;
  }>({
    defaultValues: { job: '', siteId: site ? site.siteId : null },
  });

  const { mutate: postSiteEnterSite } = usePostSiteEnterSite();

  // 관리자 등록
  const handleAdminRegister = () => {
    if (!site) {
      handleModal({
        isOpen: true,
        contents: '현장을 먼저 선택해주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '직무입력',
      contents: (
        <input
          type='text'
          className='my_input'
          placeholder='직무를 입력해주세요.(최대 8글자)'
          {...register('job')}
        />
      ),
      type: 'select',
      callback: () => {
        if (getValues().job?.trim() === '') {
          handleModal({
            isOpen: true,
            contents: '직무를 입력해주세요.',
            type: 'alert',
            depth: 2,
          });
          return;
        }
        if (getValues().job?.trim().length > 8) {
          handleModal({
            isOpen: true,
            contents: '직무는 최대 8글자까지 입력 가능합니다.',
            type: 'alert',
            depth: 2,
          });
          return;
        }
        postSiteEnterSite({ ...getValues(), siteId: site.siteId });
      },
      depth: 1,
    });
  };

  // 입장 신청이 완료되었습니다.

  return (
    <>
      <div className='step_sec'>
        <div className='step_wrap'>
          <span>STEP</span>
          <b>1</b>
        </div>
        <div className='step_wrap active'>
          <span>STEP</span>
          <b>2</b>
        </div>
        {/* <div className='step_wrap active'>
          <span>STEP</span>
          <b>3</b>
        </div> */}
      </div>
      <h2 className='flex_row_center g-12px'>
        {site ? site.siteName : '현장을 선택해주세요'}
        <button className='search-btn' onClick={handleSiteSearchModal} />
      </h2>
      <p>
        팀원은 자재요청만 가능해요!
        <br />
        지급이나 구매, 다양한 데이터를
        <br />
        취급한다면 관리자로 입장하세요!
      </p>
      <div className='btns_wrap'>
        <button className='login_btn color2 c' onClick={handleAdminRegister}>
          <span>관리자로 입장</span>
        </button>
        <button className='login_btn color1 b' onClick={handleTeamSearchModal}>
          <span>팀원으로 입장</span>
        </button>
      </div>
    </>
  );
};

export default SelectedWorksite;
