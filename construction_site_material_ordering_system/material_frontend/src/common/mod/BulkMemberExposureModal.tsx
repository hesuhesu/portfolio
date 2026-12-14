import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import TotalBtn from '../components/button/TotalBtn';
import ViewPricePermissionRadioGroup from '../components/member/ViewPricePermissionRadioGroup';
import { useModal } from '../hooks/useModal';
import { storedDefaultsForRole } from '../hooks/useSitePermissions';
import { countBulkExposureTargets } from '../utils/countBulkExposureTargets';
import { formatNumberComma } from '../utils/formatNumberComma';
import { usePutBulkMemberExposure } from '../../hooks/member/usePutBulkMemberExposure';
import {
  GetMemberFormList,
  PutBulkMemberExposureApiForm,
} from '../../interface/member';
import './bulk-member-exposure-modal.scss';

type Props = {
  siteId: number;
  members: GetMemberFormList[];
  excludeUid?: string | number;
  /** 체험 등 — 있으면 API 대신 콜백으로 적용 */
  onApply?: (form: PutBulkMemberExposureApiForm) => void;
};

const LEVEL_OPTIONS = [
  { value: '4' as const, badge: 'Lv4', name: '일반관리자' },
  { value: '5' as const, badge: 'Lv5', name: '팀원' },
];

/** 현장 Lv4/Lv5 승인 멤버 단가·금액 권한 일괄 적용 모달 */
const BulkMemberExposureModal = ({
  siteId,
  members,
  excludeUid,
  onApply,
}: Props) => {
  const { handleModal } = useModal();
  const { mutate: putBulkMemberExposure, isPending } =
    usePutBulkMemberExposure();

  const { watch, setValue, handleSubmit } =
    useForm<PutBulkMemberExposureApiForm>({
      defaultValues: {
        siteId,
        role: '4',
        canViewPrice: true,
      },
    });

  const formRole = watch('role');
  const canViewPrice = watch('canViewPrice');

  const targetCount = useMemo(
    () => countBulkExposureTargets(members, formRole, excludeUid),
    [members, formRole, excludeUid],
  );

  useEffect(() => {
    if (!formRole) return;
    const defaults = storedDefaultsForRole(formRole);
    setValue('canViewPrice', defaults.viewPrice);
  }, [formRole, setValue]);

  const onSubmit = (formData: PutBulkMemberExposureApiForm) => {
    if (targetCount === 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '일괄 적용할 승인 멤버가 없습니다.',
        type: 'alert',
        depth: 2,
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '권한 변경 확인',
      contents: `기본값 변경 시 기존에 설정된 값까지 모두 변경됩니다.\n${formatNumberComma(targetCount)}명에 대한 권한을 변경하시겠습니까?`,
      type: 'select',
      depth: 2,
      callback: () => {
        if (onApply) {
          onApply(formData);
          return;
        }
        putBulkMemberExposure(formData);
      },
    });
  };

  return (
    <>
      <section className='modal_body bulk-member-exposure-modal'>
        <div className='bulk-exposure-intro'>
          <p className='bulk-exposure-intro__title'>단가 / 금액 권한 일괄 적용</p>
          <p className='bulk-exposure-intro__desc'>
            선택한 레벨의 승인 멤버 전원에게 동일한 단가·금액 조회 권한을 한 번에
            설정합니다.
          </p>
        </div>

        <div className='bulk-exposure-section'>
          <h4 className='bulk-exposure-section__label'>대상 레벨</h4>
          <div className='bulk-exposure-level-grid'>
            {LEVEL_OPTIONS.map((option) => (
              <button
                key={option.value}
                type='button'
                className={`bulk-exposure-level-card${
                  formRole === option.value ? ' is-active' : ''
                }`}
                onClick={() => setValue('role', option.value)}
              >
                <span className='bulk-exposure-level-card__badge'>
                  {option.badge}
                </span>
                <span className='bulk-exposure-level-card__name'>
                  {option.name}
                </span>
              </button>
            ))}
          </div>
          <p className='bulk-exposure-target-count'>
            일괄 적용 대상{' '}
            <strong>{formatNumberComma(targetCount)}</strong>명
          </p>
        </div>

        <div className='bulk-exposure-section'>
          <h4 className='bulk-exposure-section__label'>단가 / 금액 권한</h4>
          <ViewPricePermissionRadioGroup
            value={canViewPrice ?? true}
            onChange={(value) => setValue('canViewPrice', value)}
          />
        </div>
      </section>
      <footer className='modal_footer'>
        <div className='flex_end'>
          <TotalBtn
            btnText='일괄 적용'
            className='color1'
            onClick={handleSubmit(onSubmit)}
            disabled={isPending || targetCount === 0}
          />
        </div>
      </footer>
    </>
  );
};

export default BulkMemberExposureModal;
