import { useFormContext } from 'react-hook-form';
import { OrdersItemDocumentReq } from '../../interface/register';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';
import { htrSizes } from '../../../../common/utils/htrSizes';
import { useState } from 'react';

const EarMoldRegisterModal = () => {
  type OptionMode = 'RIC' | 'BTE';
  const [mode, setMode] = useState<OptionMode>('RIC'); // 기본값 RIC
  const isRic = mode === 'RIC';
  const isBte = mode === 'BTE';
  const { register, getValues, setValue, watch } =
    useFormContext<OrdersItemDocumentReq>();

  return (
    <>
      <tr>
        <th>주문서 작성일</th>
        <td className="px-5px">
          <SingleDatepicker
            value={getValues('orderDate')}
            onChange={(date) => setValue('orderDate', date)}
          />
        </td>
        <th>출고요청 일자</th>
        <td className="px-5px">
          <SingleDatepicker
            value={getValues('deliveryRequestDate')}
            onChange={(date) => setValue('deliveryRequestDate', date)}
          />
        </td>
      </tr>
      <tr>
        <th>주문업체명</th>
        <td className="px-5px">
          <input
            className="form-control"
            {...register('orderCompanyName')}
          ></input>
        </td>
        <th>주문업체 연락처</th>
        <td className="px-5px">
          <input
            className="form-control"
            {...register('orderCompanyContact')}
          ></input>
        </td>
      </tr>
      <tr>
        <th>고객명</th>
        <td className="px-5px">
          <input className="form-control" {...register('customerName')} />
        </td>
        <th>고객 생년월일</th>
        <td className="px-5px">
          <SingleDatepicker
            value={getValues('customerBirthdate')}
            onChange={(date) => setValue('customerBirthdate', date)}
          />
        </td>
      </tr>
      <tr className="h-156px">
        <th>고객정보</th>
        <td colSpan={4}>
          <table className="table table-bordered my_table mw-unset table_inner">
            <colgroup>
              <col style={{ width: '13.78%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
              <col style={{ width: '8.62%' }} />
            </colgroup>
            <thead>
              <tr>
                <th className="text-center">청각검사표</th>
                <th className="text-center">125</th>
                <th className="text-center">250</th>
                <th className="text-center">500</th>
                <th className="text-center">1K</th>
                <th className="text-center">1.5K</th>
                <th className="text-center">2K</th>
                <th className="text-center">3K</th>
                <th className="text-center">4K</th>
                <th className="text-center">6K</th>
                <th className="text-center">8k</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th className="text-center">R</th>
                {htrSizes.map((size) => (
                  <td key={size} className="text-center px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register(`htr${size}` as keyof OrdersItemDocumentReq)}
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <th className="text-center">L</th>
                {htrSizes.map((size) => (
                  <td key={size} className="text-center px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register(`htl${size}` as keyof OrdersItemDocumentReq)}
                    />
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </td>
      </tr>
      <tr className="h-470px">
        <th>세부 선택</th>
        <td colSpan={4}>
          <div className="flex-start-between gap-15px">
            <div className="w-50">
              <table className="table table-bordered my_table mw-unset table_inner">
                <colgroup>
                  <col style={{ width: '114px' }} />
                  <col style={{ width: '146px' }} />
                  <col />
                </colgroup>
                <thead>
                  <tr>
                    <th className="text-center" colSpan={3}>
                      <span className="d-inline-flex align-items-center gap-2">
                        <span>RIC용 옵션</span>
                        <input
                          type="checkbox"
                          className="form-check-input mode-toggle"
                          checked={mode === 'RIC'}
                          onChange={() => setMode('RIC')}
                        />
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className={!isRic ? 'tbody-disabled' : ''}>
                  <tr>
                    <th className="text-center">쉘 형태</th>
                    <td className="h-70px" colSpan={2}>
                      <div className="d-flex gap-18px mb-10px">
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault143"
                            checked={watch('ricShellType1') === '하드'}
                            onChange={() =>
                              setValue(
                                'ricShellType1',
                                watch('ricShellType1') === '하드' ? '' : '하드',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault143"
                          >
                            하드
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked155"
                            checked={watch('ricShellType1') === '소프트'}
                            onChange={() =>
                              setValue(
                                'ricShellType1',
                                watch('ricShellType1') === '소프트'
                                  ? ''
                                  : '소프트',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked155"
                          >
                            소프트
                          </label>
                        </div>
                      </div>
                      <div className="d-flex gap-18px">
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault11"
                            checked={watch('ricShellType2') === 'Canal'}
                            onChange={() =>
                              setValue(
                                'ricShellType2',
                                watch('ricShellType2') === 'Canal'
                                  ? ''
                                  : 'Canal',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault11"
                          >
                            Canal
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked12"
                            checked={watch('ricShellType2') === 'Half Shell'}
                            onChange={() =>
                              setValue(
                                'ricShellType2',
                                watch('ricShellType2') === 'Half Shell'
                                  ? ''
                                  : 'Half Shell',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked12"
                          >
                            Half Shell
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked13"
                            checked={watch('ricShellType2') === 'Full Shell'}
                            onChange={() =>
                              setValue(
                                'ricShellType2',
                                watch('ricShellType2') === 'Full Shell'
                                  ? ''
                                  : 'Full Shell',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked13"
                          >
                            Full Shell
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                  {/* <tr>
                            <td className="h-70px" colSpan={2}>
                              <div className="d-flex gap-18px mb-10px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault16"
                                    checked={
                                      watch('ricShellType2') === 'Canal Lock'
                                    }
                                    onChange={() =>
                                      setValue('ricShellType2', 'Canal Lock')
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault16"
                                  >
                                    Canal Lock
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked17"
                                    checked={
                                      watch('ricShellType2') === 'Skeleton'
                                    }
                                    onChange={() =>
                                      setValue('ricShellType2', 'Skeleton')
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked17"
                                  >
                                    Skeleton
                                  </label>
                                </div>
                              </div>
                              <div className="text-danger">* 하드 Only</div>
                            </td>
                          </tr> */}
                  <tr>
                    <th className="text-center">커널 길이</th>
                    <td colSpan={2}>
                      <div className="d-flex gap-18px">
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault21"
                            checked={watch('ricKernelLength') === '짧게'}
                            onChange={() =>
                              setValue(
                                'ricKernelLength',
                                watch('ricKernelLength') === '짧게'
                                  ? ''
                                  : '짧게',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault21"
                          >
                            짧게
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked22"
                            checked={watch('ricKernelLength') === '중간'}
                            onChange={() =>
                              setValue(
                                'ricKernelLength',
                                watch('ricKernelLength') === '중간'
                                  ? ''
                                  : '중간',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked22"
                          >
                            중간
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked23"
                            checked={watch('ricKernelLength') === '길게'}
                            onChange={() =>
                              setValue(
                                'ricKernelLength',
                                watch('ricKernelLength') === '길게'
                                  ? ''
                                  : '길게',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked23"
                          >
                            길게
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th className="text-center">코팅 종류</th>
                    <td colSpan={2}>
                      <div className="d-flex gap-18px">
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault31"
                            checked={watch('ricCoatingType') === '일반 코팅'}
                            onChange={() =>
                              setValue(
                                'ricCoatingType',
                                watch('ricCoatingType') === '일반 코팅'
                                  ? ''
                                  : '일반 코팅',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault31"
                          >
                            일반 코팅
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked32"
                            checked={watch('ricCoatingType') === '무광 코팅'}
                            onChange={() =>
                              setValue(
                                'ricCoatingType',
                                watch('ricCoatingType') === '무광 코팅'
                                  ? ''
                                  : '무광 코팅',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked32"
                          >
                            무광 코팅
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th className="text-center h-40px" rowSpan={2}>
                      리시버
                    </th>
                    <th>오른쪽</th>
                    <th>왼쪽</th>
                  </tr>
                  <tr className="h-74px">
                    <td>
                      {/* 오른쪽 라벨은 ricReceiver2 */}
                      <input
                        className="form-control"
                        type="text"
                        {...register('ricReceiver2')}
                      />
                    </td>
                    <td>
                      {/* 왼쪽 라벨은 ricReceiver */}
                      <input
                        className="form-control"
                        type="text"
                        {...register('ricReceiver')}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th className="text-center">귀지방지</th>
                    <td className="h-70px" colSpan={2}>
                      <div className="d-flex gap-18px mb-10px">
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault41"
                            checked={watch('ricWaxGuard') === '왁스가드'}
                            onChange={() =>
                              setValue(
                                'ricWaxGuard',
                                watch('ricWaxGuard') === '왁스가드'
                                  ? ''
                                  : '왁스가드',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault41"
                          >
                            왁스가드
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked42"
                            checked={watch('ricWaxGuard') === '스피링 가드'}
                            onChange={() =>
                              setValue(
                                'ricWaxGuard',
                                watch('ricWaxGuard') === '스피링 가드'
                                  ? ''
                                  : '스피링 가드',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked42"
                          >
                            스피링 가드
                          </label>
                        </div>
                      </div>
                      <div className="d-flex gap-18px">
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault43"
                            checked={watch('ricWaxGuard') === 'ERT (튜브 연장'}
                            onChange={() =>
                              setValue(
                                'ricWaxGuard',
                                watch('ricWaxGuard') === 'ERT (튜브 연장'
                                  ? ''
                                  : 'ERT (튜브 연장',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault43"
                          >
                            ERT (튜브 연장
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="w-50">
              <table className="table table-bordered my_table mw-unset table_inner">
                <colgroup>
                  <col style={{ width: '114px' }} />
                  <col />
                </colgroup>
                <thead>
                  <tr>
                    <th className="text-center" colSpan={2}>
                      <span className="d-inline-flex align-items-center gap-2">
                        <span>BTE용 옵션</span>
                        <input
                          type="checkbox"
                          className="form-check-input mode-toggle"
                          checked={mode === 'BTE'}
                          onChange={() => setMode('BTE')}
                        />
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className={!isBte ? 'tbody-disabled' : ''}>
                  <tr>
                    <th className="text-center">쉘 형태</th>
                    <td className="h-70px" colSpan={2}>
                      <div className="d-flex gap-18px mb-10px">
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault54"
                            checked={watch('bteShellType1') === '하드'}
                            onChange={() =>
                              setValue(
                                'bteShellType1',
                                watch('bteShellType1') === '하드' ? '' : '하드',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault54"
                          >
                            하드
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked55"
                            checked={watch('bteShellType1') === '소프트'}
                            onChange={() => {
                              const newValue =
                                watch('bteShellType1') === '소프트'
                                  ? ''
                                  : '소프트';
                              setValue('bteShellType1', newValue);
                              if (
                                newValue === '소프트' &&
                                watch('bteTubeType') === '엘보우'
                              ) {
                                setValue('bteTubeType', '일반 튜브');
                              }
                            }}
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked55"
                          >
                            소프트
                          </label>
                        </div>
                      </div>
                      <div className="d-flex gap-18px">
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault51"
                            checked={watch('bteShellType2') === 'Canal'}
                            onChange={() =>
                              setValue(
                                'bteShellType2',
                                watch('bteShellType2') === 'Canal'
                                  ? ''
                                  : 'Canal',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault51"
                          >
                            Canal
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked52"
                            checked={watch('bteShellType2') === 'Half Shell'}
                            onChange={() =>
                              setValue(
                                'bteShellType2',
                                watch('bteShellType2') === 'Half Shell'
                                  ? ''
                                  : 'Half Shell',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked52"
                          >
                            Half Shell
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked53"
                            checked={watch('bteShellType2') === 'Full Shell'}
                            onChange={() =>
                              setValue(
                                'bteShellType2',
                                watch('bteShellType2') === 'Full Shell'
                                  ? ''
                                  : 'Full Shell',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked53"
                          >
                            Full Shell
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                  {/* <tr>
                            <td className="h-70px" colSpan={2}>
                              <div className="d-flex gap-18px mb-10px">
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckDefault61"
                                    checked={
                                      watch('bteShellType2') === 'Canal Lock'
                                    }
                                    onChange={() =>
                                      setValue('bteShellType2', 'Canal Lock')
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckDefault61"
                                  >
                                    Canal Lock
                                  </label>
                                </div>
                                <div className="form-check ps-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="flexCheckChecked62"
                                    checked={
                                      watch('bteShellType2') === 'Skeleton'
                                    }
                                    onChange={() =>
                                      setValue('bteShellType2', 'Skeleton')
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="flexCheckChecked62"
                                  >
                                    Skeleton
                                  </label>
                                </div>
                              </div>
                              <div className="text-danger">* 하드 Only</div>
                            </td>
                          </tr> */}
                  <tr>
                    <th className="text-center">튜브 종류</th>
                    <td className="h-128px" colSpan={2}>
                      <div className="d-flex gap-18px mb-10px">
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault71"
                            checked={watch('bteTubeType') === '일반 튜브'}
                            onChange={() =>
                              setValue(
                                'bteTubeType',
                                watch('bteTubeType') === '일반 튜브'
                                  ? ''
                                  : '일반 튜브',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault71"
                          >
                            일반 튜브
                          </label>
                        </div>
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckChecked72"
                            checked={watch('bteTubeType') === '엘보우'}
                            onChange={() =>
                              setValue(
                                'bteTubeType',
                                watch('bteTubeType') === '엘보우'
                                  ? ''
                                  : '엘보우',
                              )
                            }
                            disabled={watch('bteShellType1') === '소프트'}
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckChecked72"
                          >
                            엘보우 <span className="text-danger">(하드만)</span>
                          </label>
                        </div>
                      </div>
                      <div className="d-flex gap-18px">
                        <div className="form-check ps-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault73"
                            checked={watch('bteTubeType') === '파워슬림튜브'}
                            onChange={() =>
                              setValue(
                                'bteTubeType',
                                watch('bteTubeType') === '파워슬림튜브'
                                  ? ''
                                  : '파워슬림튜브',
                              )
                            }
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault73"
                          >
                            파워슬림튜브 [ 0 1 2 3 ]
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-15px">
            <table className="table table-bordered my_table mw-unset table_inner">
              <colgroup>
                <col style={{ width: '114px' }} />
                <col style={{ width: '300px' }} />
                <col style={{ width: '114px' }} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th className="text-center" colSpan={4}>
                    공통선택 (소프트 몰드는 벤트, 손잡이 불가)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th className="h-207px" rowSpan={2}>
                    벤트 종류
                  </th>
                  <td rowSpan={2}>
                    <div className="d-flex flex-column gap-10px">
                      <div className="form-check p-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckDefault81"
                          checked={watch('ventType') === '일반형(스탠다드)'}
                          onChange={() =>
                            setValue('ventType', '일반형(스탠다드)')
                          }
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault81"
                        >
                          일반형(스탠다드)
                        </label>
                      </div>
                      <div className="form-check p-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckChecked82"
                          checked={watch('ventType') === '레귤러'}
                          onChange={() => setValue('ventType', '레귤러')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckChecked82"
                        >
                          레귤러
                        </label>
                      </div>
                      <div className="form-check p-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckChecked83"
                          checked={watch('ventType') === 'IROS'}
                          onChange={() => setValue('ventType', 'IROS')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckChecked83"
                        >
                          IROS
                        </label>
                      </div>
                      <div className="form-check p-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckChecked84"
                          checked={watch('ventType') === '트렌치'}
                          onChange={() => setValue('ventType', '트렌치')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckChecked84"
                        >
                          트렌치
                        </label>
                      </div>
                    </div>
                  </td>
                  <th>벤트 종류</th>
                  <td>
                    <div className="d-flex gap-18px mb-10px">
                      <div className="form-check ps-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="flexCheckDefault85"
                          checked={
                            watch('ventSize') ===
                            'AOV(최적음향 벤트, 청력도 필수)'
                          }
                          onChange={() => {
                            setValue(
                              'ventSize',
                              'AOV(최적음향 벤트, 청력도 필수)',
                            );
                          }}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault85"
                        >
                          AOV(최적음향 벤트, 청력도 필수)
                        </label>
                      </div>
                    </div>

                    <div className="d-flex gap-18px mb-10px">
                      <div className="form-check ps-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="flexCheckDefault86"
                          checked={watch('ventSize') === '없음'}
                          onChange={() => {
                            setValue('ventSize', '없음');
                            setValue('ventR', '');
                            setValue('ventL', '');
                          }}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault86"
                        >
                          없음
                        </label>
                      </div>
                    </div>

                    <div className="d-flex gap-18px">
                      <div className="form-check ps-0">
                        {/* <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id="flexCheckDefault87"
                                  disabled={
                                    watch('ventSize') !==
                                    'AOV(최적음향 벤트, 청력도 필수)'
                                  }
                                /> */}
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault87"
                        >
                          R:&nbsp;
                          <input
                            type="text"
                            className="form-control d-inline-block"
                            style={{
                              width: '60px',
                              height: '25px',
                              padding: '0 5px',
                            }}
                            disabled={
                              watch('ventSize') !==
                              'AOV(최적음향 벤트, 청력도 필수)'
                            }
                            value={watch('ventR')}
                            onChange={(e) => setValue('ventR', e.target.value)}
                          />{' '}
                          mm
                        </label>
                      </div>

                      <div className="form-check ps-0">
                        {/* <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id="flexCheckDefault88"
                                  disabled={
                                    watch('ventSize') !==
                                    'AOV(최적음향 벤트, 청력도 필수)'
                                  }
                                /> */}
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault88"
                        >
                          L:&nbsp;
                          <input
                            type="text"
                            className="form-control d-inline-block"
                            style={{
                              width: '60px',
                              height: '25px',
                              padding: '0 5px',
                            }}
                            disabled={
                              watch('ventSize') !==
                              'AOV(최적음향 벤트, 청력도 필수)'
                            }
                            value={watch('ventL')}
                            onChange={(e) => setValue('ventL', e.target.value)}
                          />{' '}
                          mm
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th className="h-98px">손잡이 길이</th>
                  <td>
                    <div className="d-flex gap-18px mb-10px">
                      <div className="form-check ps-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckDefault89"
                          checked={watch('handleLength') === 'U 형태'}
                          onChange={() => setValue('handleLength', 'U 형태')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault89"
                        >
                          U 형태
                        </label>
                      </div>
                      <div className="form-check ps-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckDefault90"
                          checked={watch('handleLength') === '짧게'}
                          onChange={() => setValue('handleLength', '짧게')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault90"
                        >
                          짧게
                        </label>
                      </div>
                      <div className="form-check ps-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckDefault91"
                          checked={watch('handleLength') === '중간'}
                          onChange={() => setValue('handleLength', '중간')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault91"
                        >
                          중간
                        </label>
                      </div>
                      <div className="form-check ps-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckDefault92"
                          checked={watch('handleLength') === '길게'}
                          onChange={() => setValue('handleLength', '길게')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault92"
                        >
                          길게
                        </label>
                      </div>
                    </div>
                    <div className="d-flex gap-18px mb-10px">
                      <div className="form-check ps-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckDefault93"
                          checked={watch('handleLength') === '없음'}
                          onChange={() => setValue('handleLength', '없음')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault93"
                        >
                          없음
                        </label>
                      </div>
                    </div>
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        길이 요청
                      </label>
                      <input
                        type="text"
                        className="form-control w-150px me-5px"
                        {...register('directHandleLength')}
                      />
                      mm
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </td>
      </tr>
    </>
  );
};

export default EarMoldRegisterModal;
