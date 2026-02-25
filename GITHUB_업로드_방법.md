# GitHub 리포지토리에 올리는 방법

아래 명령어를 **프로젝트 폴더**(`oppa-netflix`)에서 **터미널**에 순서대로 입력하세요.

## 1. Git 설치 여부 확인

터미널에서 다음을 입력했을 때 버전이 나오면 이미 설치된 것입니다.

```bash
git --version
```

나오지 않으면 [Git 다운로드](https://git-scm.com/download/win) 후 설치하세요.

---

## 2. 리포지토리 초기화 및 첫 커밋

**PowerShell** 또는 **명령 프롬프트**를 열고:

```bash
cd c:\Users\user\Desktop\vibe-coding\oppa-netflix
```

그 다음:

```bash
git init
git add .
git commit -m "Initial commit: Netflix-style movie page with TMDB API"
```

---

## 3. GitHub 원격 저장소 연결 및 푸시

```bash
git remote add origin https://github.com/eodeodrjsanfwn-ui/oppa-netflix.git
git branch -M main
git push -u origin main
```

---

## 참고

- **GitHub 로그인**: 푸시할 때 GitHub 사용자명/비밀번호(또는 Personal Access Token)를 물어볼 수 있습니다.
- **이미 폴더에 `git init`이 되어 있다면**: `git init`은 건너뛰고 `git add .`부터 진행하면 됩니다.
- **이미 `origin`이 있다면**: `git remote add origin ...` 대신 `git remote set-url origin https://github.com/eodeodrjsanfwn-ui/oppa-netflix.git` 로 주소만 바꿀 수 있습니다.
