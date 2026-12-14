// import { useAtomValue, useSetAtom } from 'jotai';
// import { globalLoadingAtom, gymInfo, jwtInfo, showToastAtom } from '../../common/state';
// import { useModal } from '../../common/hooks/useModal';
// import useGoToNavigation from '../../common/hooks/useGoToNavigation';
// import { useQueryClient } from '@tanstack/react-query';
// import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
// import { getErrorMessage } from '../../common/utils/getErrorMessage';
// import CommonModal from '../../common/mod/CommonModal';

/** @example 전역관리 */
// const jwt = useAtomValue(jwtInfo);

/** @example Onload Toast */
// const showToast = useSetAtom(showToastAtom);
// showToast({
//   string: 'hello',
//   type: 0, // 0이면 체크 or 확인용, 1이면 오류용
// });

/** @example Onload Modal */
// const { handleModal, resetModal } = useModal();
// handleModal({
//   isOpen: true,
//   noHeader: true,
//   className: 'class',
//   contents: null,
//   type: '',
// });

/** @example Navigate */
// const { goToNavigation } = useGoToNavigation();
// goToNavigation('register_stamp/create', {}, true);

/** @example react query 저장값 갱신 */
// const qc = useQueryClient();
// qc.invalidateQueries({
//   queryKey: ['getProductCategoryManufacturer'],
// });

/** @example 에러 처리 (toast 있는 버전) */
// const handleErrorCode = useHandleErrorCode();
// handleErrorCode({code: res?.data?.code, string: String(res?.data?.message)});

/** @example 에러 처리 (문자열만 반환하는 버전) */
// getErrorMessage(res?.data?.code);
// const setGlobalLoading = useSetAtom(globalLoadingAtom);
// setGlobalLoading(true);
// setGlobalLoading(false);

/** @example CommonModal 메뉴얼 */
//  handleModal({
//             isOpen: true,
//             noHeader: true,
//             className: 'invite_confirmation_alert',
//             modalSize: 'md',
//             contents: <CommonModal
//                 title= {"제목"}
//                 content= {"내용"}
//                 callback={() => {
//                     setGlobalLoading(true);
//                     setGlobalLoading(false);
//                 }} />,
//             type: ''
//         })
