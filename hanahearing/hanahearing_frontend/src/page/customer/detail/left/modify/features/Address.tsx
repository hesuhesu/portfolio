import { useEffect } from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';
import { PostCustomerCustomerIdApiForm } from '../interface';

declare global {
  interface Window {
    daum: any;
  }
}

const Address = () => {
  const { register, control, setValue, watch } =
    useFormContext<PostCustomerCustomerIdApiForm>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'customerAddressList',
  });

  const customerAddressList = watch('customerAddressList');

  // ✅ 초기 세팅 시 address에 _ 가 있으면 나누기
  useEffect(() => {
    if (!fields.length) return;

    fields.forEach((field, index) => {
      const addr = field.address;
      if (addr && addr.includes('_')) {
        const [before, after] = addr.split(/_(.+)/); // 첫 번째 _만 기준으로 분리
        setValue(`customerAddressList.${index}.address`, before);
        setValue(`customerAddressList.${index}.addressDetail`, after || '');
      }
    });
  }, [fields, setValue]);

  // 대표주소 라디오 버튼 하나만 선택되도록 설정
  const handleDefaultChange = (selectedIndex: number) => {
    fields.forEach((_, index) => {
      setValue(
        `customerAddressList.${index}.defaultFlag`,
        index === selectedIndex,
      );
    });
  };

  // Daum 주소 API 스크립트 삽입
  useEffect(() => {
    const script = document.createElement('script');
    script.src =
      '//t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const openDaumPostcode = (index: number) => {
    new window.daum.Postcode({
      oncomplete: (data: any) => {
        setValue(`customerAddressList.${index}.address`, data.address);
        setValue(`customerAddressList.${index}.zipcode`, data.zonecode);
        setValue(`customerAddressList.${index}.addressDetail`, '');
      },
    }).open();
  };

  const addressTypeOptions = ['자택', '직장', '기타'];

  return (
    <div className="myaccordion active">
      <div className="myaccordion_header">
        <div className="card_heading">주소</div>
        <div className="myaccordion_toolbar">
          <button
            type="button"
            className="btn btn-light color-3 w-40px btn_xs"
            onClick={() =>
              append({
                customerAddressId: undefined,
                addressType: '',
                address: '',
                zipcode: '',
                defaultFlag: fields.length === 0,
                mailReceivableFlag: true,
                addressDetail: '',
              })
            }
          >
            +
          </button>
          {/* <button className="btn btn-default p-0 ms-10px">
            <img
              className="m-0"
              src={`${process.env.PUBLIC_URL}/assets/icons/myaccordion_btn_up.png`}
              alt=""
            />
          </button> */}
        </div>
      </div>

      {fields?.length > 0 && (
        <div className="myaccordion_content light">
          {fields.map((field, index) => (
            <table
              key={field.id}
              className="table table-bordered my_table mw-unset mb-0"
            >
              <tbody>
                <tr>
                  <td>
                    <div className="d-flex align-items-center">
                      <select
                        className="form-select me-5px w-80px"
                        onChange={(e) =>
                          setValue(
                            `customerAddressList.${index}.addressType`,
                            e.target.value,
                          )
                        }
                        value={customerAddressList?.[index]?.addressType || ''}
                      >
                        <option value="">선택</option>
                        {addressTypeOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        className="form-control w-80px"
                        {...register(
                          `customerAddressList.${index}.addressType`,
                        )}
                        placeholder="주소 유형"
                      />

                      {/* ✅ 대표 주소 라디오 (하나만 선택 가능) */}
                      <div className="form-check ms-10px">
                        <input
                          type="radio"
                          className="form-check-input"
                          name="defaultAddress"
                          checked={
                            customerAddressList?.[index]?.defaultFlag || false
                          }
                          onChange={() => handleDefaultChange(index)}
                          id={`defaultFlag-${index}`}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`defaultFlag-${index}`}
                        >
                          대표
                        </label>
                      </div>

                      <div
                        className="form-check"
                        style={{ paddingLeft: '10px' }}
                      >
                        <input
                          type="checkbox"
                          className="form-check-input"
                          {...register(
                            `customerAddressList.${index}.mailReceivableFlag`,
                          )}
                          id={`mailFlag-${index}`}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`mailFlag-${index}`}
                        >
                          우편물 수신
                        </label>
                      </div>

                      <button
                        type="button"
                        className="btn btn-default p-0 ms-8px"
                        onClick={() => {
                          const isDefault =
                            customerAddressList?.[index]?.defaultFlag;

                          remove(index);

                          // 다음 프레임에서 반영되므로 setTimeout으로 defer
                          setTimeout(() => {
                            const updatedList = watch('customerAddressList');
                            if (!updatedList || updatedList.length === 0)
                              return;

                            // 삭제된 게 defaultFlag 였다면 처리
                            if (isDefault) {
                              // index가 남아 있다면 그걸 true로, 아니면 마지막 항목을 true로
                              const nextIndex = updatedList[index]
                                ? index
                                : updatedList.length - 1;

                              setValue(
                                `customerAddressList.${nextIndex}.defaultFlag`,
                                true,
                              );
                            }
                          }, 0);
                        }}
                      >
                        <img
                          src={`${process.env.PUBLIC_URL}/assets/icons/icon_btn_del_file.svg`}
                          alt="삭제"
                        />
                      </button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td>
                    <div className="d-flex">
                      <input
                        type="text"
                        className="form-control"
                        {...register(`customerAddressList.${index}.zipcode`)}
                        disabled
                      />
                      <button
                        type="button"
                        className="btn btn-success color-2 w-80px btn_sm ms-5px"
                        onClick={() => openDaumPostcode(index)}
                      >
                        주소찾기
                      </button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register(`customerAddressList.${index}.address`)}
                      disabled
                    />
                  </td>
                </tr>

                <tr>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register(
                        `customerAddressList.${index}.addressDetail`,
                      )}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          ))}
        </div>
      )}
    </div>
  );
};

export default Address;
