import { useAtomValue, useSetAtom } from 'jotai';
import { gymInfo, jwtInfo, showToastAtom } from '../../common/state';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useQueryClient } from '@tanstack/react-query';

// 전역관리
const jwt = useAtomValue(jwtInfo);
const gym = useAtomValue(gymInfo);

// Onload Toast
const showToast = useSetAtom(showToastAtom);
showToast({
  string: 'hello',
  type: 0, // 0이면 체크 or 확인용, 1이면 오류용
});

// Onload Modal
const { handleModal, resetModal } = useModal();
handleModal({
  isOpen: true,
  noHeader: true,
  className: 'class',
  contents: null, // 여기에 Modal 컴포넌트 넣기
  type: '',
});

// Navigate
const { goToNavigation } = useGoToNavigation();
goToNavigation('register_stamp/create', {}, true);

// react query 저장값 갱신
const qc = useQueryClient();
qc.invalidateQueries({
  queryKey: ['getProductCategoryManufacturer'],
});
