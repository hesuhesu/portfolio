import TotalBtn from '../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useModal } from '../../../../common/hooks/useModal';
import { getFileServerBaseUrl } from '../../../../common/utils/getFileServerBaseUrl';
import { useDeleteBanner } from '../../../../hooks/배너관리/useDeleteBanner';
import { GetBannerForm } from '../../../../interfaces/배너관리';

const url = getFileServerBaseUrl();

const List = ({
  setIsRegister,
  modify,
  setModify,
  getBanner,
}: {
  setIsRegister: React.Dispatch<React.SetStateAction<boolean>>;
  modify: GetBannerForm | null;
  setModify: React.Dispatch<React.SetStateAction<GetBannerForm | null>>;
  getBanner: GetBannerForm[];
}) => {
  const { handleModal } = useModal();

  const { mutate: deleteBanner } = useDeleteBanner();

  const sortedBanner = (getBanner ?? []).sort(
    (a, b) => a.bannerId - b.bannerId,
  );

  const handleModify = (item: GetBannerForm) => {
    if (modify && modify !== item) {
      handleModal({
        isOpen: true,
        contents: '현재 수정 중인 배너가 있습니다. 그래도 수정하시겠습니까?',
        depth: 1,
        type: 'select',
        callback: () => {
          setModify(item);
          setIsRegister(false);
        },
      });
    } else {
      setModify(item);
      setIsRegister(false);
    }
  };

  const handleDelete = (item: GetBannerForm) => {
    handleModal({
      isOpen: true,
      contents: '해당 배너를 삭제하시겠습니까?',
      depth: 1,
      type: 'select',
      callback: () => {
        if (item === modify) {
          handleModal({
            isOpen: true,
            contents:
              '현재 수정 중인 배너가 삭제됩니다. 그래도 삭제하시겠습니까?',
            depth: 2,
            type: 'select',
            callback: () => {
              deleteBanner(
                { id: item.bannerId },
                {
                  onSuccess: (res) => {
                    if (
                      String(res?.data?.code) === '0000' &&
                      res?.status === 200
                    ) {
                      setModify(null);
                    }
                  },
                },
              );
            },
          });
          return;
        }
        deleteBanner(
          { id: item.bannerId },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                setModify(null);
              }
            },
          },
        );
      },
    });
  };

  const handleDownload = async (file: GetBannerForm) => {
    try {
      const fileUrl = `${url}/Banner/${file.bannerId}/${file.url}`;

      const res = await fetch(fileUrl);
      const blob = await res.blob();

      const downloadUrl = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = file.originalFileName || 'download';
      document.body.appendChild(a);
      a.click();

      a.remove();
      window.URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      handleModal({
        isOpen: true,
        contents: '파일 다운로드에 실패했습니다.',
        depth: 1,
        type: 'alert',
      });
    }
  };

  const handleBannerRegister = () => {
    if (getBanner?.length === 2) {
      handleModal({
        isOpen: true,
        contents: '등록 가능한 배너의 수는 최대 2개입니다.',
        depth: 1,
        type: 'alert',
      });
      return;
    }
    setIsRegister(true);
    setModify(null);
  };

  return (
    <>
      <section className='main_contents mb-20px'>
        <h5 className='sub_title'>목록</h5>
        <table className='my_table mb-20px'>
          <colgroup>
            <col style={{ width: '7.4%' }} />
            <col style={{ width: '25.5%' }} />
            <col style={{ width: '16%' }} />
            <col />
            <col style={{ width: '7.4%' }} />
            <col style={{ width: '100px' }} />
            <col style={{ width: '100px' }} />
          </colgroup>
          <thead>
            <tr>
              <th>등록 순위</th>
              <th>이미지</th>
              <th>첨부</th>
              <th>배너 연결 주소</th>
              <th>사용 여부</th>
              <th>수정</th>
              <th>삭제</th>
            </tr>
          </thead>
          <tbody>
            {sortedBanner?.length > 0 ? (
              sortedBanner.map((banner, index) => (
                <tr key={banner.bannerId}>
                  <td>{index + 1}</td> {/* ✅ 1,2 순서 */}
                  <td>
                    <img
                      alt='banner'
                      // src={`${import.meta.env.VITE_URL_PATH}/assets/images/banner1.png`}
                      src={`${url}/Banner/${banner.bannerId}/${banner.url}`}
                      className='banner_manage_img'
                    />
                  </td>
                  <td>
                    <div className='board_file_wrap'>
                      <a
                        className='board_file'
                        onClick={() => handleDownload(banner)}
                      >
                        <span>{banner.originalFileName}</span>
                      </a>
                    </div>
                  </td>
                  <td className='t-left'>
                    <a
                      href={banner.connectAddress}
                      target='_blank'
                      className='underline'
                    >
                      {banner.connectAddress}
                    </a>
                  </td>
                  <td>{String(banner.isUse) === 'true' ? '사용' : '미사용'}</td>
                  <td>
                    <TotalBtn
                      className='grey3 w-48px h-28px f-14px m-auto'
                      btnText='수정'
                      onClick={() => handleModify(banner)}
                    />
                  </td>
                  <td>
                    <TotalBtn
                      className='grey1 w-48px h-28px f-14px m-auto'
                      btnText='삭제'
                      onClick={() => handleDelete(banner)}
                    />
                  </td>
                </tr>
              ))
            ) : (
              <EmptyTr colSpan={7} msg='등록된 배너가 없습니다.' />
            )}
          </tbody>
        </table>
        <div className='flex_end'>
          <TotalBtn
            className='black'
            btnText='+ 배너 등록'
            onClick={handleBannerRegister}
          />
        </div>
      </section>
    </>
  );
};

export default List;
