import { Control, Controller } from 'react-hook-form';
import { PutMemberRoleApiForm } from '../../interface/member';
import ViewPricePermissionRadioGroup from './ViewPricePermissionRadioGroup';
import './member-exposure-permission-fields.scss';

type Props = {
  formRole: string;
  control: Control<PutMemberRoleApiForm>;
  disabled?: boolean;
};

/** Lv4/Lv5 단가·금액 조회 권한 */
const MemberExposurePermissionFields = ({
  formRole,
  control,
  disabled = false,
}: Props) => {
  if (formRole !== '4' && formRole !== '5') {
    return null;
  }

  return (
    <div className='member-exposure-permission-fields flex-center align-items-start'>
      <label className='modal_label w-90px mb-8px'>노출 권한</label>
      <div className='member-exposure-permission-fields__content'>
        <Controller
          name='canViewPrice'
          control={control}
          render={({ field }) => (
            <ViewPricePermissionRadioGroup
              value={field.value ?? true}
              onChange={field.onChange}
              disabled={disabled}
            />
          )}
        />
      </div>
    </div>
  );
};

export default MemberExposurePermissionFields;
