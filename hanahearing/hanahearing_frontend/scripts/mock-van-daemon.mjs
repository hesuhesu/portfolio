/**
 * VAN 로컬 데몬(NVPosToCatReq.exe :9088) 목업.
 *
 * 응답 프레임 근거:
 * - 모듈/niceResult.txt 실거래 샘플(D2 승인, 155B)
 * - 모듈/nicews.js parse_recv_data
 * - FE parseCardResponse
 *
 * 프레임: [totLen4][PCAT][status4][bodyLen4][body]
 * body: STX + FS필드들 + ETX (샘플 한글은 CP949)
 *
 *   node scripts/mock-van-daemon.mjs
 *   node scripts/mock-van-daemon.mjs --mode=replay   # niceResult.txt 바이트 그대로
 *   node scripts/mock-van-daemon.mjs --mode=reject
 *   node scripts/mock-van-daemon.mjs --mode=agent_error
 *   node scripts/mock-van-daemon.mjs --mode=timeout
 */
import http from 'node:http';

const FS = String.fromCharCode(0x1c);
const STX = String.fromCharCode(0x02);
const ETX = String.fromCharCode(0x03);

/** 벤더 모듈/niceResult.txt 원본 hex (D2 승인 성공 실응답) */
const NICE_RESULT_SAMPLE_HEX =
  '303135315043415430303030303133390244321c411c1c1c3236303631383131353933341c34303030301c301c31313538323030391c30371c30371cbdc5c7d1c4abb5e51cbdc5c7d1c4abb5e51c30373138373435331c3436313935342a2a2a2a2a2a333137371c30301c303436311c323339333330303030311c1cc0dab5bfc0ccc3bcc0fcc7a52fc3a2b1b8b8c5c0d4bad2b0a11c1c1c301c03';

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, '').split('=');
    return [k, v ?? 'true'];
  }),
);

const PORT = Number(args.port ?? 9088);
const MODE = args.mode ?? 'success';
const DELAY_MS = Number(args.delay ?? 500);

function pad4(n) {
  return String(n).padStart(4, '0');
}

function frameResponse(status4, bodyBuf) {
  const bodyLen = bodyBuf.length;
  const totLen = 16 + bodyLen;
  const header = Buffer.from(
    `${pad4(totLen)}PCAT${status4}${pad4(bodyLen)}`,
    'ascii',
  );
  return Buffer.concat([header, bodyBuf]);
}

function nowYymmddhhmmss() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return (
    String(d.getFullYear()).slice(2) +
    p(d.getMonth() + 1) +
    p(d.getDate()) +
    p(d.getHours()) +
    p(d.getMinutes()) +
    p(d.getSeconds())
  );
}

function detectCommand(rawBody) {
  let decoded = rawBody;
  try {
    decoded = decodeURIComponent(rawBody);
  } catch {
    // ignore
  }
  const m = decoded.match(/D[1-4]/);
  return m ? m[0] : 'D1';
}

function encodeBodyUtf8(parts) {
  return Buffer.from(parts.join(FS), 'utf8');
}

function buildSuccessBody(cmd) {
  const ts = nowYymmddhhmmss();
  const uniqueId = `MOCK${Date.now()}`.slice(0, 18).padEnd(18, '0');
  const approvalNo = String(Math.floor(10000000 + Math.random() * 89999999));

  if (cmd === 'D3' || cmd === 'D4') {
    return encodeBodyUtf8([
      `${STX}${cmd}`,
      'A',
      '',
      '',
      ts,
      '1000',
      '91',
      approvalNo,
      'CONSUMER',
      '01',
      '010****678',
      '0001',
      '2393300001',
      'MOCK CASH OK',
      '',
      '',
      '0',
      ETX,
    ]);
  }

  // niceResult.txt 필드 인덱스와 동일
  return encodeBodyUtf8([
    `${STX}${cmd}`,
    'A',
    uniqueId,
    '',
    ts,
    '1000',
    '91',
    approvalNo,
    '07',
    '07',
    'MOCKCARD',
    'MOCKACQ',
    '07187453',
    '461954******3177',
    '00',
    '0461',
    '2393300001',
    '',
    'MOCK APPROVED',
    '',
    '',
    '0',
    ETX,
  ]);
}

function buildRejectBody(cmd) {
  return encodeBodyUtf8([
    `${STX}${cmd}`,
    'B',
    'REJECT1',
    'MOCK REJECT',
    nowYymmddhhmmss(),
    '1000',
    '91',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    'MOCK REJECTED',
    '',
    '',
    '0',
    ETX,
  ]);
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.writeHead(405, { 'Content-Type': 'text/plain' });
    res.end('POST only');
    return;
  }

  const chunks = [];
  req.on('data', (c) => chunks.push(c));
  req.on('end', () => {
    const raw = Buffer.concat(chunks).toString('utf8');
    const cmd = detectCommand(raw);
    console.log(
      `[mock-van] ${new Date().toISOString()} cmd=${cmd} mode=${MODE}`,
    );

    if (MODE === 'timeout') {
      console.log('[mock-van] timeout — no response');
      return;
    }

    setTimeout(() => {
      let payload;
      if (MODE === 'replay') {
        payload = Buffer.from(NICE_RESULT_SAMPLE_HEX, 'hex');
        console.log('[mock-van] replaying niceResult.txt (155B real sample)');
      } else if (MODE === 'agent_error') {
        payload = frameResponse('0003', Buffer.from('AGENT', 'ascii'));
      } else if (MODE === 'reject') {
        payload = frameResponse('0000', buildRejectBody(cmd));
      } else {
        payload = frameResponse('0000', buildSuccessBody(cmd));
      }

      res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Content-Length': payload.length,
      });
      res.end(payload);
      console.log(`[mock-van] responded ${payload.length} bytes`);
    }, DELAY_MS);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(
    `[mock-van] http://127.0.0.1:${PORT} mode=${MODE} delay=${DELAY_MS}ms`,
  );
  console.log(
    '[mock-van] 근거: 모듈/niceResult.txt + nicews.js / 가장 정확: --mode=replay',
  );
});
