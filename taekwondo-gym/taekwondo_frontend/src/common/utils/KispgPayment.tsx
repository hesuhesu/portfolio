import { useEffect } from "react";
import ReactDOM from "react-dom";
import { usePostV1GymPgPaymentRes } from "../../hooks/pg/usePostV1GymPgPaymentRes";
import { useAtomValue, useSetAtom } from "jotai";
import { globalLoadingAtom, gymInfo, jwtInfo } from "../state";

interface KISPGPayFormProps {
  values: { [key: string]: string };
  url: string;
  onClose?: () => void;
}

const KISPGPayForm = ({ values, url, onClose }: KISPGPayFormProps) => {
  const jwt = useAtomValue(jwtInfo);
  const gym = useAtomValue(gymInfo);
  const setGlobalLoading = useSetAtom(globalLoadingAtom);
  const { mutate: postV1GymPgPaymentRes } = usePostV1GymPgPaymentRes(
    "정상적으로 결제가 완료되었습니다. 화면에 반영되지 않을 경우, 화면을 새로고침한 후 다시 확인해 주세요."
  );

  useEffect(() => {
    const form = document.getElementById("kispg_pay_form") as HTMLFormElement;
    form?.submit();
  }, []);


  /**
   function receive_result(data, url, charSet){

        const newData = Object.assign({}, data, {
            gym_id: '623d7e2b-462a-441d-9a7f-20a92a791217',
            g_master_id: '1795769f-c159-4a9a-9189-9ed644c40704'
        });


        $.ajax({
            url: url,
            type: 'POST',
            data: JSON.stringify(newData),
            contentType: 'application/json',
            charset: charSet,
            success: function(response) {
                console.log('Success:', response);
            },
            error: function(xhr, status, error) {
                console.error('Error:', error);
            }
        });
    }
   */

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // 신뢰할 수 있는 origin만 허용
      if (
        !(
          event.origin.includes("kispg.co.kr") ||
          event.origin.includes(import.meta.env.VITE_API_URL)
        )
      ) {
        return;
      }

      const data = event.data;
      console.log("결제 결과 데이터 : ", data);

      if (data?.resultCode === "0000") {
        // 결제 성공
        setGlobalLoading(true);
        postV1GymPgPaymentRes({
          ...data?.data,
          gym_id: gym?.gymId,
          g_master_id: jwt?.sub
        }, {
          onSettled: () => {
            setGlobalLoading(false);
          }
        });
        onClose?.();
      } else {
        // 결제 실패/취소
        console.warn("결제 실패:", data?.resultMsg);
        setGlobalLoading(false); // 이거 추가
        onClose?.();
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [onClose]);

  return ReactDOM.createPortal(
    <>
      {/* 배경 오버레이 - 클릭 시 닫히지 않음 */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.5)",
          zIndex: 9998,
        }}
      />

      {/* 중앙 고정 박스 */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          // background: "#fff",
          // borderRadius: 8,
          // boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          zIndex: 9999,
          width: 1000,
          height: 730,
          padding: 16,
        }}
      >
        <iframe
          name="kispg_payment_iframe"
          title="KISPG 결제창"
          style={{
            width: "100%",
            height: "100%",
            // border: "1px solid #ccc",
          }}
        />
        <form
          id="kispg_pay_form"
          method="post"
          action={url}
          target="kispg_payment_iframe"
          style={{ display: "none" }}
        >
          {Object.entries(values).map(([k, v]) => (
            <input key={k} type="hidden" name={k} value={v} />
          ))}
        </form>
      </div>
    </>,
    document.body
  );
};

export default KISPGPayForm;
