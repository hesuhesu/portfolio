import React, { useState } from 'react';
import { jwtInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';

const Drawer = () => {
  const jwt = useAtomValue(jwtInfo);
  const [showCall, setShowCall] = useState<boolean>(false);
  const [showSale, setShowSale] = useState<boolean>(false);
  const [showRepair, setShowRepair] = useState<boolean>(false);
  const [showAnnouncement, setShowAnnouncement] = useState<boolean>(false);

  return (
    <>
      {jwt?.role !== '1' && (
        <button
          className="btn btn-default btn1 sidebtn p-0"
          onClick={() => setShowCall((prev) => !prev)}
        >
          <img
            className="m-0"
            src={process.env.PUBLIC_URL + '/assets/icons/sidebtn_top.png'}
            alt=""
          />
        </button>
      )}
      {/* <button
        className="btn btn-default btn2 sidebtn p-0"
        onClick={() => setShowSale((prev) => !prev)}
      >
        <img
          className="m-0"
          src={process.env.PUBLIC_URL + '/assets/icons/sidebtn_green.png'}
          alt=""
        />
      </button>
      <button
        className="btn btn-default btn3 sidebtn p-0"
        onClick={() => setShowRepair((prev) => !prev)}
      >
        <img
          className="m-0"
          src={process.env.PUBLIC_URL + '/assets/icons/sidebtn_purple.png'}
          alt=""
        />
      </button> */}
      <button
        className="btn btn-default btn2 sidebtn p-0"
        onClick={() => setShowAnnouncement((prev) => !prev)}
      >
        <img
          className="m-0"
          src={process.env.PUBLIC_URL + '/assets/icons/sidebtn_blue.png'}
          alt=""
        />
      </button>

      {/*{jwt?.role !== '1' && <Call toggle={{ showCall, setShowCall }} />}*/}
      {/* <Sale toggle={{ showSale, setShowSale }} /> */}
      {/* <Repair toggle={{ showRepair, setShowRepair }} /> */}
    </>
  );
};

export default Drawer;
