import React from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import List from './features/List';

interface Props {
  toggle: {
    showRepair: boolean;
    setShowRepair: React.Dispatch<React.SetStateAction<boolean>>;
  };
}

const Repair = ({ toggle }: Props) => {
  return (
    <Offcanvas
      className="my_canvas canvas3 w-573 my_sidebar_573"
      show={toggle?.showRepair}
      onHide={() => toggle?.setShowRepair((prev) => !prev)}
      placement={'end'}
      backdrop={false}
    >
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>
          <img
            className="me-15px"
            src={process.env.PUBLIC_URL + '/assets/icons/icon_hdr_canv3.png'}
            alt=""
          />
          제조사 수리
        </Offcanvas.Title>
      </Offcanvas.Header>
      <List />
    </Offcanvas>
  );
};

export default Repair;
