import ReactNativeBlobUtil from 'react-native-blob-util';
import type { SessionSubmitPayload } from '../bridge/listeningBridgeTypes';

type SubmitFiles = {
  emaRecordPath?: string | null;
  emaCommentRecordPath?: string | null;
};

function normalizeBaseUrl(url: string): string {
  return url.replace(/\/$/, '');
}

async function reissueTokens(
  apiBaseUrl: string,
  refreshToken: string,
): Promise<{ accessToken: string; refreshToken: string } | null> {
  const response = await fetch(
    `${normalizeBaseUrl(apiBaseUrl)}/api/auth/reissue`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    },
  );

  if (!response.ok) return null;

  const data = (await response.json()) as {
    result?: { accessToken?: string; refreshToken?: string };
  };
  const accessToken = data.result?.accessToken;
  const nextRefresh = data.result?.refreshToken;
  if (!accessToken || !nextRefresh) return null;
  return { accessToken, refreshToken: nextRefresh };
}

/** multipart EMA submit — emaRecord + emaCommentRecord */
export async function submitEmaSurvey(
  payload: SessionSubmitPayload,
  files: SubmitFiles,
): Promise<{
  emaId?: number | null;
  accessToken: string;
  refreshToken: string;
}> {
  const apiBaseUrl = normalizeBaseUrl(payload.apiBaseUrl);
  const url = `${apiBaseUrl}/api/ema/survey/submit`;

  const surveyJson = JSON.stringify({
    dailySequence: payload.dailySequence,
    answers: payload.answers.map((answer) => ({
      questionId: answer.questionId,
      selectedItemIds: answer.selectedItemIds,
    })),
    comment: payload.comment ?? null,
  });

  const parts: Array<{
    name: string;
    filename?: string;
    type?: string;
    data: string;
  }> = [{ name: 'survey', type: 'application/json', data: surveyJson }];

  if (files.emaRecordPath) {
    parts.push({
      name: 'emaRecord',
      filename: 'ema-record.m4a',
      type: 'audio/m4a',
      data: ReactNativeBlobUtil.wrap(
        files.emaRecordPath.replace('file://', ''),
      ),
    });
  }

  if (files.emaCommentRecordPath) {
    parts.push({
      name: 'emaCommentRecord',
      filename: 'ema-comment.m4a',
      type: 'audio/m4a',
      data: ReactNativeBlobUtil.wrap(
        files.emaCommentRecordPath.replace('file://', ''),
      ),
    });
  }

  let accessToken = payload.accessToken;
  let refreshToken = payload.refreshToken;

  const doFetch = () =>
    ReactNativeBlobUtil.fetch(
      'POST',
      url,
      {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'multipart/form-data',
      },
      parts,
    );

  let response = await doFetch();

  if (response.respInfo.status === 401) {
    const reissued = await reissueTokens(apiBaseUrl, refreshToken);
    if (!reissued) {
      throw new Error('인증이 만료되었습니다. 다시 로그인해 주세요.');
    }
    accessToken = reissued.accessToken;
    refreshToken = reissued.refreshToken;
    response = await doFetch();
  }

  const status = response.respInfo.status;
  const bodyText = await response.text();

  if (status < 200 || status >= 300) {
    let message = '기록 제출에 실패했습니다.';
    try {
      const parsed = JSON.parse(bodyText) as { message?: string };
      if (parsed.message?.trim()) message = parsed.message.trim();
    } catch {
      // ignore
    }
    throw new Error(message);
  }

  let emaId: number | null = null;
  try {
    const parsed = JSON.parse(bodyText) as { emaId?: number };
    emaId = parsed.emaId ?? null;
  } catch {
    // success body may be plain DTO
  }

  return { emaId, accessToken, refreshToken };
}

type AmbientUploadAuth = {
  dailySequence: number;
  accessToken: string;
  refreshToken: string;
  apiBaseUrl: string;
};

/** 완료된 회차에 객관식(설문 구간) 음성만 첨부 — /api/ema/survey/record */
export async function uploadEmaRecord(
  auth: AmbientUploadAuth,
  emaRecordPath: string,
): Promise<void> {
  const apiBaseUrl = normalizeBaseUrl(auth.apiBaseUrl);
  const url = `${apiBaseUrl}/api/ema/survey/record?dailySequence=${auth.dailySequence}`;

  const parts = [
    {
      name: 'emaRecord',
      filename: 'ema-record.m4a',
      type: 'audio/m4a',
      data: ReactNativeBlobUtil.wrap(emaRecordPath.replace('file://', '')),
    },
  ];

  let accessToken = auth.accessToken;
  let refreshToken = auth.refreshToken;

  const doFetch = () =>
    ReactNativeBlobUtil.fetch(
      'POST',
      url,
      {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'multipart/form-data',
      },
      parts,
    );

  let response = await doFetch();

  if (response.respInfo.status === 401) {
    const reissued = await reissueTokens(apiBaseUrl, refreshToken);
    if (!reissued) {
      throw new Error('인증이 만료되었습니다. 다시 로그인해 주세요.');
    }
    accessToken = reissued.accessToken;
    refreshToken = reissued.refreshToken;
    response = await doFetch();
  }

  const status = response.respInfo.status;
  if (status < 200 || status >= 300) {
    const bodyText = await response.text();
    let message = '객관식 음성 업로드에 실패했습니다.';
    try {
      const parsed = JSON.parse(bodyText) as { message?: string };
      if (parsed.message?.trim()) message = parsed.message.trim();
    } catch {
      // ignore
    }
    throw new Error(message);
  }
}
