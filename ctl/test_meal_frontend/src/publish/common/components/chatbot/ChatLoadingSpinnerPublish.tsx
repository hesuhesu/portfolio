import { BeatLoader } from 'react-spinners';

/** AI 응답 로딩 스피너 */
const ChatLoadingSpinnerPublish = () => (
  <div className='spinner-container'>
    <BeatLoader color='#BEBEBE' size={6} margin={4} speedMultiplier={1} />
  </div>
);

export default ChatLoadingSpinnerPublish;
