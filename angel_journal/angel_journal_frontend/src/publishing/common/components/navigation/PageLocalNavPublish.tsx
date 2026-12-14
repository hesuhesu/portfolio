import React from 'react';

const PageLocalNavPublish = ({
  menu1,
  menu2,
  menu3,
  showMenu3 = false,
}: {
  menu1?: string;
  menu2?: string;
  menu3?: string;
  showMenu3?: boolean;
}) => {
  return (
    <nav className='page_nav'>
      <span>{menu1}</span>
      <h4 className='menu_nav1'>{menu2}</h4>

      {showMenu3 && <h4 className='menu_nav2'>{menu3}</h4>}
    </nav>
  );
};

export default PageLocalNavPublish;
