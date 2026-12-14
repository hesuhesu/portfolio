import { Controller, useForm } from 'react-hook-form';
import { OrdersItemReq, PostOrdersApiForm1 } from '../../interface/register';
import { useGetFranchiseUserIdFranchise } from '../../../franchise/main/hooks/useGetFranchiseUserIdFranchise';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';
import { useAtom, useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useBasicInfoManagement } from '../hooks/useBasicInfoManagement';
import { useSearchParams } from 'react-router-dom';

const BasicInformation = ({
  basicInfo,
  setBasicInfo,
  setOrderList,
}: {
  basicInfo: PostOrdersApiForm1;
  setBasicInfo: React.Dispatch<React.SetStateAction<PostOrdersApiForm1>>;
  setOrderList: React.Dispatch<React.SetStateAction<OrdersItemReq[]>>;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const [franchiseId, setFranchiseId] = useAtom(franchiseIdAtom);
  const { data: getFranchiseUserIdFranchise } = useGetFranchiseUserIdFranchise(
    Number(jwt?.userId),
  );
  const { control, register, getValues, setValue } =
    useForm<PostOrdersApiForm1>({
      defaultValues: {
        ...basicInfo,
      },
    });

  const [tempFranchiseId, setTempFranchiseId] = useState(
    basicInfo?.franchiseId ?? 0,
  );

  const { handleFranchiseChange } = useBasicInfoManagement();

  useEffect(() => {
    const id = basicInfo?.franchiseId || 0;
    setFranchiseId(id);
    setValue('franchiseId', id);
    setTempFranchiseId(id);
  }, [basicInfo?.franchiseId]);

  useEffect(() => {
    setValue('handlerName', basicInfo?.handlerName);
  }, [basicInfo?.handlerName]);

  const [searchParams, setSearchParams] = useSearchParams();

  const handleFranchiseChangeWrapper = (nextId: number) => {
    // 기존 handleFranchiseChange 로직 호출
    handleFranchiseChange(
      nextId,
      tempFranchiseId,
      basicInfo,
      setTempFranchiseId,
      setFranchiseId,
      setBasicInfo,
      setValue,
      setOrderList,
      setSearchParams,
    );
  };

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between">
          <h3 className="card_heading">기본정보</h3>
        </div>

        <div className="table_scroll mt-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col />
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>주문번호</th>
                <td className="px-5px">
                  <input
                    type="text"
                    className="form-control"
                    disabled
                    {...register('ordersNumber')}
                  />
                </td>
                <th>상태</th>
                <td className="px-5px">
                  {/* <select
                    className="form-select"
                    {...register('state')}
                    onChange={(e) =>
                      setBasicInfo({
                        ...basicInfo,
                        state: e.target.value,
                      })
                    }
                  >
                    <option value="1">주문완료</option>
                    <option value="2">입고완료</option>
                    <option value="3">주문취소</option>
                  </select> */}
                  <input
                    type="text"
                    className="form-control"
                    placeholder="고객 관리 준비 중.."
                    disabled
                    value={'주문완료'}
                  />
                </td>
              </tr>
              <tr>
                <th>주문 일시</th>
                <td>{getValues('orderDate')}</td>
                <th>담당자</th>
                <td className="px-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('handlerName')}
                    // onChange={(e) =>
                    //   setBasicInfo({
                    //     ...basicInfo,
                    //     handlerName: e.target.value,
                    //   })
                    // }
                    disabled={true}
                  />
                </td>
              </tr>
              <tr>
                <th>지점명</th>
                <td className="px-5px">
                  <Controller
                    control={control}
                    name="franchiseId"
                    render={({ field }) => (
                      <select
                        className="form-select"
                        {...field}
                        value={field.value ?? ''}
                        onChange={(e) => {
                          const selectedValue = Number(e.target.value);
                          // rollback & show modal
                          handleFranchiseChangeWrapper(selectedValue);
                        }}
                      >
                        {getFranchiseUserIdFranchise?.map(
                          (item: {
                            franchiseId: string;
                            centerName: string;
                          }) => (
                            <option
                              key={item.franchiseId}
                              value={item.franchiseId}
                            >
                              {item.centerName}
                            </option>
                          ),
                        )}
                      </select>
                    )}
                  />
                </td>
                <th></th>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BasicInformation;
