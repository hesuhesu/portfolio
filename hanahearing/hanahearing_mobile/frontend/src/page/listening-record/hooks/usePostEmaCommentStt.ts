import { useMutation } from '@tanstack/react-query';
import { postEmaCommentSttApi } from '@/api/ema';

/** EMA 자유기술 음성 STT */
export function usePostEmaCommentStt() {
  return useMutation({
    mutationFn: (audio: Blob) => postEmaCommentSttApi(audio),
  });
}
