import { UseFormReturn } from 'react-hook-form';
import { InquiryType } from '../../interface';
import { useParams } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom, jwtInfo } from '../../../../../../common/state';
import usePostCustomerMiddleInquiry from '../usePostCustomerMiddleInquiry';
import dayjs from 'dayjs';
import { DefaultResType } from '../../../../../../common/types/response';

export default function useInquiry(
  InquiryEditDataForm: UseFormReturn<InquiryType>,
  onClickBtn: (i: string) => any,
  setInquiryData?: (data: DefaultResType['data']) => void,
) {
  const { id: customerId } = useParams();
  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;
  const jwt = useAtomValue(jwtInfo);
  const userId = jwt?.userId;

  // 판매 등록/수정
  const { mutateAsync: mutatePostCustomerMiddleInquiryAsync } =
    usePostCustomerMiddleInquiry(customerId ?? '0');

  const btnInquirySave = async () => {
    // 등록
    // const formValues = InquiryEditDataForm.getValues();

    // mutatePostCustomerMiddleInquiry({
    //   ...formValues,
    //   customerId: Number(customerId ?? 0),
    //   examDate: dayjs().format('YYYY-MM-DD'),
    // });
    const formValues = InquiryEditDataForm.getValues();
    try {
      const response = await mutatePostCustomerMiddleInquiryAsync({
        ...formValues,
        customerId: Number(customerId ?? 0),
        examDate: dayjs().format('YYYY-MM-DD'),
      });

      setInquiryData?.({ ...response.data });
    } catch (err: any) {
      // console.error('API 호출 실패:', err);

      // console.error(
      //   'API 호출 실패 (stringified):',
      //   JSON.stringify(err, null, 2),
      // );
      throw err;
    }
  };

  // 판매 등록/수정 폼 취소
  const btnExperienceCancel = () => {
    onClickBtn('0');
  };

  return { btnInquirySave };
}
