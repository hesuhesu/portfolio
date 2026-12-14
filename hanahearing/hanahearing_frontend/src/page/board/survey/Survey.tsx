import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Management from './management/Management';
import ManagementHQ from './management_hq/ManagementHQ';
import Register from './register/Register';
import Input from './input/Input';
import Answer from './answer/Answer';
import Result from './result/Result';
import Modify from './modify/Modify';

const Survey: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* ------- 본부 ------- * */}
      <Route key={key} path={'/management_hq'} element={<ManagementHQ />} />
      {/* 설문 등록 * */}
      <Route key={key} path={'/register'} element={<Register />} />
      {/* 설문지 결과 * */}
      <Route key={key} path={'/result/:id'} element={<Result />} />
      {/** 설문지 수정 */}
      <Route key={key} path={'/modify/:id'} element={<Modify />} />

      {/* ------- 가맹점 ------- * */}
      {/* 설문지 관리 * */}
      <Route key={key} path={'/management'} element={<Management />} />
      {/* 설문지 입력 * */}
      <Route key={key} path={'/input/:id'} element={<Input />} />
      {/* 설문지 참여자 대답 * */}
      <Route key={key} path={'/answer/:id'} element={<Answer />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Survey;
