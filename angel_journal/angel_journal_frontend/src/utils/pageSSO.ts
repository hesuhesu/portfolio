// 페이지 이동 (SSO)

export const navigateAsSSO = (
  encryptedId: string | null,
  encryptedPw: string | null,
  redirectUrl: string | null,
  isNewTab: boolean = false,
) => {
  if (!redirectUrl) return;

  const form = document.createElement('form');
  form.method = 'POST';
  form.action =
    redirectUrl?.startsWith('https://1004bang.net') ||
    redirectUrl?.startsWith('https://www.1004bang.net')
      ? 'https://www.1004bang.net/bbs/login_check.php'
      : redirectUrl?.startsWith('https://www.healingsam.com') ||
          redirectUrl?.startsWith('https://healingsam.com')
        ? 'https://www.healingsam.com/bbs/login_check.php'
        : '';

  form.style.display = 'none'; // 화면에 안 보이도록

  // 새탭으로 열기
  if (isNewTab) {
    form.target = '_blank';
  }

  const url = document.createElement('input');
  url.name = 'url';

  if (!redirectUrl) redirectUrl = 'https://www.1004bang.net';
  url.value = redirectUrl;

  const mbId = document.createElement('input');
  mbId.name = 'mb_id';
  mbId.value = encryptedId ?? '';

  const mbPw = document.createElement('input');
  mbPw.name = 'mb_password';
  mbPw.value = encryptedPw ?? '';

  form.appendChild(url);
  form.appendChild(mbId);
  form.appendChild(mbPw);

  document.body.appendChild(form);
  form.submit();

  // 제출 후 form 제거
  document.body.removeChild(form);
};

// 천사방/힐링샘 url 체크
export const isInnerUrl = (url: string) => {
  return (
    url.startsWith('https://1004bang.net') ||
    url.startsWith('https://www.1004bang.net') ||
    url.startsWith('https://healingsam.com') ||
    url.startsWith('https://www.healingsam.com')
  );
};
