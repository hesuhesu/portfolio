import { useModal } from "../../../../common/hooks/useModal";
import { PostV1GymAdmSelectForm } from "../../../../interface/account";
import AdminCreate from "../mod/AdminCreate";
import { useTranslation } from 'react-i18next';

const Header = ({ data }: { data: PostV1GymAdmSelectForm }) => {

    const { t } = useTranslation();

    const { handleModal } = useModal();

    const handleCreate = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'xl',
            className: 'custom_poup_main register_administrator_popup_main',
            contents: <AdminCreate />,
            type: '',
            depth: 1
        });
    }
    return <>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 className='pb-0'>{t('accountList')}</h2>
            {data?.info?.length > 0 &&
                <button className='all_btn blue_btn width_171' onClick={handleCreate}>{t('addAdminCoach')}</button>
            }
        </div></>
}

export default Header;