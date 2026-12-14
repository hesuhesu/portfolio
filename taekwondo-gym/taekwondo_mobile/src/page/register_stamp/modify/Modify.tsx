import { FormProvider, set, useForm } from 'react-hook-form';
import { usePostV1MySelect } from '../../../hooks/master_management/usePostV1MySelect';
import { jwtInfo, showToastAtom } from '../../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import List from "./features/List";
import Header from "./features/Header";
import { defaultPostV1GymAdmCreateApiForm, PostV1GymCreateApiForm, PostV1GymUpdateApiForm } from '../../../interface/stamp_admin_management';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useParams } from 'react-router-dom';
import { usePostV1GymUpdate } from '../../../hooks/stamp_admin_management/usePostV1GymUpdate';
import { usePostV1GymSelect } from '../../../hooks/stamp_admin_management/usePostV1GymSelect';
import { useEffect, useState } from 'react';
import { parseJsonData } from '../../../common/utils/parseJsonData';
import { useGetV1GymGymInfoImageViewLogo } from '../../../hooks/stamp_admin_management/useGetV1GymGymInfoImageView';
import { useGetV1GymGymInfoImageViewSign } from '../../../hooks/stamp_admin_management/useGetV1GymGymInfoImageSign';

const Modify = () => {
    const { id } = useParams<{ id: string }>();
    const { goToNavigation } = useGoToNavigation();
    const jwt = useAtomValue(jwtInfo);
    const email = localStorage.getItem('t-nectEmail');
    const [auth, setAuth] = useState<boolean>(false);
    const showToast = useSetAtom(showToastAtom);
    const [logoParams, setLogoParams] = useState({ gym_id: id || null, g_master_id: jwt?.sub || null, gym_img_gbn: 'A' });
    const [signParams, setSignParams] = useState({ gym_id: id || null, g_master_id: jwt?.sub || null, gym_img_gbn: 'B' });
    const { data: postV1MySelect } = usePostV1MySelect({ g_master_id: jwt?.sub || null, g_master_eml: email || null });
    const { data: postV1GymSelect } = usePostV1GymSelect({ g_master_id: jwt?.sub || null, gym_id: id || null });
    const { data: logoImg } = useGetV1GymGymInfoImageViewLogo(logoParams);
    const { data: signImg } = useGetV1GymGymInfoImageViewSign(signParams);
    const { mutate: postV1GymUpdate } = usePostV1GymUpdate();
    const form = useForm<PostV1GymCreateApiForm>();

    useEffect(() => {
        if (!jwt) return;
        setLogoParams({ gym_id: id || null, g_master_id: jwt?.sub || null, gym_img_gbn: 'A' });
        setSignParams({
            gym_id: id || null, g_master_id: jwt?.sub || null, gym_img_gbn: 'B'
        });
    }, [jwt]);

    useEffect(() => {
        if (!logoImg || !(logoImg instanceof Blob)) {
            return;
        }
        const file = new File(
            [logoImg],
            postV1GymSelect?.data?.info?.gym_logo_img,
            {
                type: logoImg?.type || 'image/jpeg',
                lastModified: Date.now(),
            }
        );
        form.setValue('gym_logo_img_file', file);
    }, [logoImg]);

    useEffect(() => {
        if (!signImg || !(signImg instanceof Blob)) {
            return;
        }
        const file = new File(
            [signImg],
            postV1GymSelect?.data?.info?.gym_seal_img,
            {
                type: signImg?.type || 'image/jpeg',
                lastModified: Date.now(),
            }
        );
        form.setValue('gym_seal_img_file', file);
    }, [signImg]);

    useEffect(() => {
        // 아직 데이터를 받아오지 않았으면 무시
        if (!postV1GymSelect) return;

        if (Number(postV1GymSelect?.code) !== 1000) { // 서비스 가입이 안되었을 때 로직
            console.log("??");
            showToast({
                string: '서비스 가입이 필요합니다. 가입 후 시도해주세요!',
                type: 1, // 0: success, 1: error
            });
            goToNavigation('service/apply', {}, true);
            return;
        }
        if (postV1GymSelect?.data?.info) {
            form.reset(postV1GymSelect?.data?.info);  // 새 값으로 form 값 초기화
            if (postV1GymSelect?.data?.info?.gym_biz_reg) setAuth(true);
            return;
        }
        form.reset(defaultPostV1GymAdmCreateApiForm);
    }, [postV1GymSelect]);

    const onSubmit = (data: PostV1GymUpdateApiForm) => {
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
        postV1GymUpdate({ ...data, g_master_id: String(jwt?.sub), gym_id: String(id) }, {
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
                <List onSubmit={onSubmit} auth={auth} setAuth={setAuth} />
            </div>
        </FormProvider>
    )
}

export default Modify;