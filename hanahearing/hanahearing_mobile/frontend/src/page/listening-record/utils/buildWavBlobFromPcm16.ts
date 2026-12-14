/** PCM16 청크 배열을 WAV Blob으로 조립 */
export function buildWavBlobFromPcm16(
  chunks: Int16Array[],
  sampleRate = 16_000,
): Blob | null {
  if (chunks.length === 0) {
    return null;
  }

  const totalSamples = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  if (totalSamples === 0) {
    return null;
  }

  const pcm = new Int16Array(totalSamples);
  let offset = 0;
  for (const chunk of chunks) {
    pcm.set(chunk, offset);
    offset += chunk.length;
  }

  const dataByteLength = pcm.length * 2;
  const buffer = new ArrayBuffer(44 + dataByteLength);
  const view = new DataView(buffer);

  const writeString = (pos: number, value: string) => {
    for (let i = 0; i < value.length; i += 1) {
      view.setUint8(pos + i, value.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + dataByteLength, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, dataByteLength, true);

  const pcmBytes = new Uint8Array(buffer, 44);
  pcmBytes.set(new Uint8Array(pcm.buffer, pcm.byteOffset, pcm.byteLength));

  return new Blob([buffer], { type: 'audio/wav' });
}
