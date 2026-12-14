import { useFieldArray, useFormContext } from 'react-hook-form';
import { PostCustomerApiForm } from '../interface';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

type Props = {
  prefillPhoneNumber?: string;
};

const Contact = ({ prefillPhoneNumber }: Props) => {
  const location = useLocation();
  const { control, register, setValue, watch } =
    useFormContext<PostCustomerApiForm>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'customerPhoneNumberList',
  });

  const customerPhoneNumberList = watch('customerPhoneNumberList');

  useEffect(() => {
    const nextPhoneNumber = prefillPhoneNumber ?? location?.state?.phoneNumber;
    if (!nextPhoneNumber) return;
    if (
      customerPhoneNumberList?.some(
        (phoneNumber) => phoneNumber.number === nextPhoneNumber,
      )
    ) {
      return;
    }
    append({
      phoneType: '',
      number: nextPhoneNumber,
      defaultFlag: fields.length === 0, // ✅ 첫 항목만 true
    });
  }, [
    append,
    customerPhoneNumberList,
    fields.length,
    location,
    prefillPhoneNumber,
  ]);

  const handleDefaultChange = (selectedIndex: number) => {
    fields.forEach((_, index) => {
      setValue(
        `customerPhoneNumberList.${index}.defaultFlag`,
        index === selectedIndex,
      );
    });
  };

  return (
    <div className="myaccordion active">
      <div className="myaccordion_header">
        <div className="card_heading">연락처</div>
        <div className="myaccordion_toolbar">
          <button
            className="btn btn-light color-3 w-40px btn_xs"
            onClick={() =>
              append({
                phoneType: '',
                number: '',
                defaultFlag: fields.length === 0, // ✅ 첫 항목만 true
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
      {fields.length > 0 && (
        <div className="myaccordion_content light">
          <table className="table table-bordered my_table mw-unset mb-0">
            {/* ✅ 헤더 추가 */}
            <thead>
              <tr>
                <th style={{ width: '75px' }}>구분</th>
                <th style={{ width: '75px' }}>선택값</th>
                <th style={{ width: 'auto' }}>연락처</th>
                <th style={{ width: '20px' }}>대표</th>
                <th style={{ width: '20px' }}>삭제</th>
              </tr>
            </thead>
            <tbody>
              {fields.map((field, index) => (
                <tr key={field.id}>
                  <td className="p-4px">
                    <select
                      className="form-select pointer"
                      onChange={(e) => {
                        const value = e.target.value;
                        setValue(
                          `customerPhoneNumberList.${index}.phoneType`,
                          value,
                        );
                      }}
                      value={customerPhoneNumberList?.[index]?.phoneType || ''}
                    >
                      <option value="">선택</option>
                      <option value="핸드폰">핸드폰</option>
                      <option value="집">집</option>
                      <option value="회사">회사</option>
                      <option value="남편">남편</option>
                      <option value="부인">부인</option>
                      <option value="따님">따님</option>
                      <option value="아드님">아드님</option>
                      <option value="며느님">며느님</option>
                      <option value="사위">사위</option>
                      <option value="아버지">아버지</option>
                      <option value="어머니">어머니</option>
                    </select>
                  </td>

                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register(
                        `customerPhoneNumberList.${index}.phoneType` as const,
                      )}
                    />
                  </td>

                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register(
                        `customerPhoneNumberList.${index}.number` as const,
                      )}
                    />
                  </td>

                  <td className="text-center px-5px">
                    <input
                      type="radio"
                      name="defaultPhone"
                      className="mx-10px pointer form-check-input"
                      checked={
                        customerPhoneNumberList?.[index]?.defaultFlag === true
                      }
                      onChange={() => handleDefaultChange(index)}
                    />
                  </td>

                  <td className="text-center px-5px">
                    <button
                      type="button"
                      className="btn btn-default p-0"
                      onClick={() => {
                        const isDefault =
                          customerPhoneNumberList?.[index]?.defaultFlag;

                        remove(index);

                        // 삭제 후 대표번호 자동 설정
                        setTimeout(() => {
                          const updatedList = watch('customerPhoneNumberList');
                          if (!updatedList || updatedList.length === 0) return;

                          if (isDefault) {
                            const nextIndex = updatedList[index]
                              ? index
                              : updatedList.length - 1;

                            setValue(
                              `customerPhoneNumberList.${nextIndex}.defaultFlag`,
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
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Contact;
