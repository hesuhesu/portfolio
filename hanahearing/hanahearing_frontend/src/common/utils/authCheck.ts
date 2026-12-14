// ✅ useAuthCheck.ts (또는 utils 말고 hooks 폴더에 넣는 것을 추천)
import base64 from 'base-64';

export function authCheck() {
  const token = localStorage.getItem('hanahearing_accessToken');
  if (!token) {
    return 1;
  }

  try {
    const payload = token.split('.')[1];
    const decodedPayload = payload.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = JSON.parse(
      decodeURIComponent(escape(base64.decode(decodedPayload))),
    );

    if (!decoded || !decoded.exp) {
      localStorage.removeItem('hanahearing_accessToken');
      return 2;
    }

    // if (decoded.exp < Date.now() / 1000) {
    //   return decoded;
    // }
    return decoded;
  } catch (error) {
    console.error('[authCheck error]', error);
    localStorage.removeItem('hanahearing_accessToken');
    return;
  }
}
