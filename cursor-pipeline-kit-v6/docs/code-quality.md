# ESLint 및 Prettier 사용 안내
ESLint는 코드 문제, Prettier는 서식을 검사합니다. 이 템플릿은 신규 React Web TypeScript용 기본 설정이며 RN/Next.js 또는 기존 legacy ESLint 프로젝트에는 그대로 덮어쓰지 않습니다.

## 적용 순서
1. 실제 Web 프로젝트 루트에서 기존 eslint.config.*, .eslintrc*, prettier 설정, package.json, Node와 lockfile을 확인합니다.
2. 기존 설정이 있으면 유지·병합합니다. RN은 기존 @react-native ESLint 설정을 우선합니다.
3. 설정이 없으면 templates/react-web-quality/의 eslint.config.mjs, .prettierrc.json, .prettierignore를 Web 루트에 복사합니다.
4. package.merge.json은 기존 package.json에 scripts/devDependencies 항목을 병합하는 참고 파일입니다. 이름을 바꿔 package.json 전체를 덮어쓰지 않습니다. 버전은 ESLint 9 + typescript-eslint 8 + Prettier 3 기준 범위이며 설치할 때 실제 Node/peerDependencies 호환성을 확인하고 lockfile에 확정합니다.
5. 사용 중인 package manager로 의존성을 설치합니다. npm이면 `npm install`을 실행합니다. 기존 lockfile 종류를 유지합니다.
6. `npm run lint`, `npm run format:check`와 프로젝트의 typecheck/build를 실행합니다. format 명령은 서식을 실제 수정하므로 검토한 파일에 한해 적용합니다.

format은 전체 폴더를 대상으로 하는 선택적 수동 명령입니다. Agent는 기존 프로젝트 전체에 일괄 실행하지 않습니다. 필요한 경우 `npx prettier --write src/features/auth/pages/LoginPage.tsx`처럼 변경 파일을 지정합니다. /reviewer는 lint:fix/format을 실행하지 않습니다.

선택적으로 Cursor에 Prettier 확장을 설치하고 해당 언어의 기본 Formatter 및 저장 시 서식을 설정할 수 있습니다. 기존 편집기 설정은 병합하세요.

공식 참고: https://typescript-eslint.io/getting-started/ 및 https://prettier.io/docs/install.html
