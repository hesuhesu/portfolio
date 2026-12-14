import { usePostAuthDecode } from '../../../../hooks/auth/usePostAuthDecode';
import { useGetBanner } from '../../../../hooks/banner/useGetBanner';
import { isInnerUrl, navigateAsSSO } from '../../../../utils/pageSSO';

const Top5 = () => {
  const { data: getBanner } = useGetBanner();
  const { mutate: postAuthDecode } = usePostAuthDecode();

  const handleGoToBannerLink = (url: string) => {
    // 천사방 or 힐링샘 링크인 경우만 SSO
    if (!isInnerUrl(url)) {
      window.open(url, '_blank');
      return;
    }

    const id = localStorage.getItem('authId');
    const pw = localStorage.getItem('authPw');

    let decryptedId = '';
    let decryptedPw = '';

    postAuthDecode(String(id), {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000') {
          decryptedId = res?.data?.result;
          postAuthDecode(String(pw), {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000') {
                decryptedPw = res?.data?.result;
                navigateAsSSO(decryptedId, decryptedPw, url, true);
                return;
              }
            },
          });
        }
      },
    });
  };

  return (
    <>
      <article className='main_top4'>
        <div className='banner_wrap'>
          {getBanner?.count === 1 ? (
            <div
              className='banner'
              onClick={() => handleGoToBannerLink(getBanner?.bigBannerUrl)}
            >
              <a>
                <img
                  style={{ pointerEvents: 'none' }}
                  alt='banner'
                  src={
                    getBanner?.count
                      ? `${import.meta.env.VITE_FILE_SERVER_URL}/api/file/download/2?fileDomain=BANNER`
                      : `${import.meta.env.VITE_URL_PATH}/assets/images/main_banner1.png`
                  }
                  width={240}
                  height={220}
                  className='banner_img'
                />
              </a>
            </div>
          ) : (
            <>
              <div
                className='banner'
                onClick={() => handleGoToBannerLink(getBanner?.smallBanner1Url)}
              >
                <a>
                  <img
                    style={{ pointerEvents: 'none' }}
                    alt='banner'
                    src={
                      getBanner?.count
                        ? `${import.meta.env.VITE_FILE_SERVER_URL}/api/file/download/3?fileDomain=BANNER`
                        : `${import.meta.env.VITE_URL_PATH}/assets/images/main_banner1.png`
                    }
                    width={240}
                    height={105}
                    className='banner_img'
                  />
                </a>
              </div>
              <div
                className='banner'
                onClick={() => handleGoToBannerLink(getBanner?.smallBanner2Url)}
              >
                <a>
                  <img
                    style={{ pointerEvents: 'none' }}
                    alt='banner'
                    src={
                      getBanner?.count
                        ? `${import.meta.env.VITE_FILE_SERVER_URL}/api/file/download/4?fileDomain=BANNER`
                        : `${import.meta.env.VITE_URL_PATH}/assets/images/main_banner2.png`
                    }
                    width={240}
                    height={105}
                    className='banner_img'
                  />
                </a>
              </div>
            </>
          )}
        </div>
      </article>
    </>
  );
};

export default Top5;
