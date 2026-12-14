import './view-price-permission-radio-group.scss';

type Props = {
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  title?: string;
  description?: string;
};

/** 단가·금액 조회 권한 — 공개/비공개 라디오 */
const ViewPricePermissionRadioGroup = ({
  value,
  onChange,
  disabled = false,
  title = '단가 / 금액 조회',
  description = '지급·구매 요청 목록·상세의 단가·금액 표시',
}: Props) => {
  return (
    <div className='view-price-permission-radio-group'>
      <p className='view-price-permission-radio-group__title'>{title}</p>
      <p className='view-price-permission-radio-group__desc'>{description}</p>
      <div className='view-price-permission-radio-group__options'>
        <label className='view-price-permission-radio-group__option'>
          <input
            type='radio'
            name='viewPricePermission'
            checked={value === true}
            disabled={disabled}
            onChange={() => onChange(true)}
          />
          <span>공개</span>
        </label>
        <label className='view-price-permission-radio-group__option'>
          <input
            type='radio'
            name='viewPricePermission'
            checked={value === false}
            disabled={disabled}
            onChange={() => onChange(false)}
          />
          <span>비공개</span>
        </label>
      </div>
    </div>
  );
};

export default ViewPricePermissionRadioGroup;
