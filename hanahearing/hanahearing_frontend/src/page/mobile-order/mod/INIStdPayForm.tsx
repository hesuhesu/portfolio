import { useEffect } from 'react';
import ReactDOM from 'react-dom';

interface INIStdPayFormProps {
  values: { [key: string]: string };
}

const INIStdPayForm = ({ values }: INIStdPayFormProps) => {
  return ReactDOM.createPortal(
    <>
      <iframe
        name="ini_payment_iframe"
        title="KG이니시스 결제창"
        style={{
          width: '100%',
          height: '600px',
          border: '1px solid #ccc',
          marginTop: '20px',
        }}
      />

      <form
        id="ini_pay_form"
        method="post"
        action="https://stdpay.inicis.com/payMain/Card"
        target="ini_payment_iframe"
      >
        {Object.entries(values).map(([name, value]) => (
          <input key={name} type="hidden" name={name} value={value} />
        ))}
      </form>
    </>,
    document.body,
  );
};

export default INIStdPayForm;
