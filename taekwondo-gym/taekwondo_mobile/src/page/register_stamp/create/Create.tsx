import { FormProvider, useForm } from 'react-hook-form';
import { usePostV1MySelect } from '../../../hooks/master_management/usePostV1MySelect';
import { jwtInfo, showToastAtom } from '../../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import List from "./features/List";
import Header from "./features/Header";
import { defaultPostV1GymCreateApiForm, PostV1GymCreateApiForm } from '../../../interface/stamp_admin_management';
import { usePostV1GymCreate } from '../../../hooks/stamp_admin_management/usePostV1GymCreate';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { parseJsonData } from '../../../common/utils/parseJsonData';

const Create = () => {
    const { goToNavigation } = useGoToNavigation();
    const showToast = useSetAtom(showToastAtom);
    const jwt = useAtomValue(jwtInfo);
    const email = localStorage.getItem('t-nectEmail');
    const { data: postV1MySelect } = usePostV1MySelect({ g_master_id: jwt?.sub || null, g_master_eml: email || null });
    const { mutate: postV1GymCreate } = usePostV1GymCreate();
    const form = useForm<PostV1GymCreateApiForm>({ defaultValues: defaultPostV1GymCreateApiForm });

    const onSubmit = (data: PostV1GymCreateApiForm) => {
        if (!data?.gym_zip_code && data?.gym_addr) {
            showToast({
                string: '해당 도장 주소는 우편번호 검색 시 정보가 없습니다.',
                type: 1
            })
            return;
        }
        else if (!data?.gym_biz_reg) {
            showToast({
                string: '사업자 등록번호 인증을 마무리 후 도장 등록을 진행해주세요.',
                type: 1
            })
            return;
        }

        postV1GymCreate({ ...data, g_master_id: String(jwt?.sub) }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) {
                    console.log("gym 개수 : ", parseJsonData(postV1MySelect?.info?.GYM_LIST, [
                        "GYM_ID",
                        "GYM_NAME",
                        "GYM_BIZ_REG",
                        "GYM_SRVC_STTS",
                    ])?.length);
                    if (parseJsonData(postV1MySelect?.info?.GYM_LIST, [
                        "GYM_ID",
                        "GYM_NAME",
                        "GYM_BIZ_REG",
                        "GYM_SRVC_STTS",
                    ])?.length === 0) {
                        goToNavigation('register_stamp/create/success', {}, true);
                        return;
                    }
                    goToNavigation('register_stamp/modify/success', {}, true);
                    return;
                }
            }, onError: () => {

            }
        });
    }

    return (
        <FormProvider {...form}>
            <div className="body-box">
                <Header postV1MySelect={postV1MySelect} />
                <List onSubmit={onSubmit} />
            </div>
        </FormProvider>
    )
}

export default Create;