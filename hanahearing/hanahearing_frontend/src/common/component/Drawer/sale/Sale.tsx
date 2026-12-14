import React from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import List from './features/List';

interface Props {
  toggle: {
    showSale: boolean;
    setShowSale: React.Dispatch<React.SetStateAction<boolean>>;
  };
}

const Sale = ({ toggle }: Props) => {
  return (
    <Offcanvas
      className="my_canvas canvas2 w-573 my_sidebar_573"
      show={toggle?.showSale}
      onHide={() => toggle?.setShowSale((prev) => !prev)}
      placement={'end'}
      backdrop={false}
    >
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>
          <img
            className="me-15px"
            src={process.env.PUBLIC_URL + '/assets/icons/icon_hdr_canv2.png'}
            alt=""
          />
          보청기 주문
        </Offcanvas.Title>
      </Offcanvas.Header>
      <List />
    </Offcanvas>
  );
};

export default Sale;
