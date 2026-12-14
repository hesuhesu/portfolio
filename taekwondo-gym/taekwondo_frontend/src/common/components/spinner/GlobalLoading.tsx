// components/common/GlobalLoading.tsx
import { useAtomValue } from 'jotai';
import Spinner from './Spinner';
import { globalLoadingAtom } from '../../state';

const GlobalLoading = () => {
    const isLoading = useAtomValue(globalLoadingAtom);
    return isLoading ? <Spinner fullscreen /> : null;
};

export default GlobalLoading;