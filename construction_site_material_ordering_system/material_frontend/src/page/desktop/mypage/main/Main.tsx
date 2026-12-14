import { useState } from 'react';
import Filter from './features/Filter';
import List from './features/List';

const Main = () => {
  const [keyword, setKeyword] = useState<string>('');

  return (
    <>
      <div className='main_contents_sec'>
        <Filter setKeyword={setKeyword} />
        <List keyword={keyword} />
      </div>
    </>
  );
};

export default Main;
