import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

const url = 'api/consultation/stt';

export type ConsultationSttAudioRes = {
  transcript: string;
};

/** 통화 녹음·첨부 오디오 파일 STT (서버 Google Speech-to-Text) */
export async function postConsultationSttAudioApi(
  file: File,
): Promise<DefaultResType<ConsultationSttAudioRes>> {
  const fd = new FormData();
  fd.append('file', file);
  return await baseApi.post(`${url}/audio`, fd);
}

/** telephony 실시간 전사 초안 → Claude Haiku + STT 보정 사전(풍부판) 텍스트 보정 */
export async function postConsultationSttTranscriptRefineApi(
  transcript: string,
): Promise<DefaultResType<ConsultationSttAudioRes>> {
  return await baseApi.post(`${url}/transcript/refine`, { transcript });
}

/** 레거시: chirp_2 + phrase boost 음성 재전사 */
export async function postConsultationSttAudioRefineApi(
  file: File,
): Promise<DefaultResType<ConsultationSttAudioRes>> {
  const fd = new FormData();
  fd.append('file', file);
  return await baseApi.post(`${url}/audio/refine`, fd);
}
