import { useFieldArray, useFormContext } from 'react-hook-form';
import { PostCustomerApiForm } from '../interface';

const Etc = () => {
  const { register, setValue, control } = useFormContext<PostCustomerApiForm>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'customerExtraInfoList',
  });

  return (
    <>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <div className="card_heading">기타정보</div>
          <div className="myaccordion_toolbar">
            <button
              className="btn btn-light color-3 w-40px btn_xs"
              onClick={() =>
                append({
                  infoValue: '',
                })
              }
            >
              +
            </button>
            {/* <button className="btn btn-default p-0 ms-10px">
              <img
                className="m-0"
                src={
                  process.env.PUBLIC_URL +
                  '/assets/icons/myaccordion_btn_up.png'
                }
                alt=""
              />
            </button> */}
          </div>
        </div>
        {fields?.length > 0 && (
          <div className="myaccordion_content light">
            <table className="table table-bordered my_table mw-unset mb-0">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                {fields.map((field, index) => (
                  <tr key={field.id}>
                    <th>기타정보1</th>
                    <td className="p-4px">
                      <div className="d-flex align-items-center">
                        <input
                          type="text"
                          className="form-control ms-5px"
                          {...register(
                            `customerExtraInfoList.${index}.infoValue` as const,
                          )}
                        />
                        <button
                          type="button"
                          className="btn btn-default p-0 ms-8px"
                          onClick={() => remove(index)}
                        >
                          <img
                            src={`${process.env.PUBLIC_URL}/assets/icons/icon_btn_del_file.svg`}
                            alt="삭제"
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default Etc;
