import React from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { defaultPostDrawerNoticeListApiForm } from './interface';
import { usePostDrawerNoticeList } from './hooks/usePostDrawerNoticeList';

interface Props {
  toggle: {
    showAnnouncement: boolean;
    setShowAnnouncement: React.Dispatch<React.SetStateAction<boolean>>;
  };
}

const Announcement = ({ toggle }: Props) => {
  const { searchParams } = useDynamicSearchParams(
    defaultPostDrawerNoticeListApiForm,
  );
  const { data: postDrawerNoticeList } = usePostDrawerNoticeList(searchParams);
  //   const form = useForm<PostDrawerNoticeListApiForm>({
  //     defaultValues: defaultPostDrawerNoticeListApiForm,
  //   });
  return (
    // <Offcanvas
    //   className="my_canvas canvas4 w-573 my_sidebar_573"
    //   show={toggle?.showAnnouncement}
    //   onHide={() => toggle?.setShowAnnouncement((prev) => !prev)}
    //   placement={'end'}
    //   backdrop={false}
    // >
    <Offcanvas
      className="my_canvas canvas4 w-573 my_sidebar_573"
      show={toggle?.showAnnouncement}
      onHide={() => toggle?.setShowAnnouncement((prev) => !prev)}
      placement="end"
      backdrop={false} // ✅ 배경 클릭 방지
      scroll={true} // ✅ 내부 스크롤 허용
      enforceFocus={false} // ✅ focus 강제 제어 끔 (중요!)
      autoFocus={false} // ✅ 열릴 때 자동 포커스 방지
      restoreFocus={false} // ✅ 닫힐 때 focus 복구 안 함
    >
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>
          <img
            className="me-15px"
            src={process.env.PUBLIC_URL + '/assets/icons/icon_hdr_canv4.png'}
            alt="공지사항 icon"
          />
          공지사항
        </Offcanvas.Title>
      </Offcanvas.Header>
    </Offcanvas>
  );
};

export default Announcement;
