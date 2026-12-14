import React from 'react';

const TotalBtnPublish = ({
  btnText,
  className,
  onClick,
}: {
  className?: string;
  btnText?: string;
  onClick?: () => void;
}) => {
  return (
    <button className={`basic_btn ${className}`} onClick={onClick}>
      {btnText}
    </button>
  );
};
export default TotalBtnPublish;
