import { Tooltip } from 'react-tooltip';

const TooltipComponent = () => {
  return (
    <>
      <Tooltip
        id='my-tooltip-children-card1'
        className='guide_white'
        place='top'
      >
        <div>
          <div className='flex_row_center g-10px mb-4px'>
            <span className='guide_tooltip_icon' />
            <b className='f-700 f-14px t-444'>summary</b>
          </div>
          <p className='f-14px t-444 lh-140 tooltip_text'>
            신규 HS <b className='f-700'>N</b>건, HS 상이{' '}
            <b className='f-700'>N</b>건
          </p>
        </div>
      </Tooltip>
    </>
  );
};

export default TooltipComponent;
