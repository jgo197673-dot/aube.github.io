# AUBELASH 랜딩페이지 에러 해결 가이드

> 초보자를 위한 에러 해결 과정 정리 문서

---

## 📋 목차

1. [프로젝트 설치 에러 (OneDrive 문제)](#1-프로젝트-설치-에러-onedrive-문제)
2. [폴더 중복 문제](#2-폴더-중복-문제)
3. [코드 문법 에러](#3-코드-문법-에러)
4. [테마송 파일 연결](#4-테마송-파일-연결)
5. [앞으로 작업할 때 주의사항](#5-앞으로-작업할-때-주의사항)

---

## 1. 프로젝트 설치 에러 (OneDrive 문제)

### 🔴 발생한 에러

```
Error: Cannot find module 'C:\Users\jihae\OneDrive\Desktop\개인작업\AUBE\aubelash-landing\node_modules\next\dist\bin\next'
```

또는

```
'next'은(는) 내부 또는 외부 명령, 실행할 수 있는 프로그램, 또는 배치 파일이 아닙니다.
```

### 🔍 원인

- **OneDrive 동기화 폴더**에서 `pnpm install`이 제대로 작동하지 않음
- 한국어 경로(`개인작업`)와 OneDrive의 실시간 동기화가 충돌
- `node_modules` 폴더가 비어있거나 깨진 상태

### ✅ 해결 방법

**프로젝트를 OneDrive 밖으로 복사해서 작업**

```powershell
# 1. OneDrive 폴더를 C:\ 드라이브로 복사
Copy-Item -Recurse -Force "C:\Users\jihae\OneDrive\Desktop\개인작업\AUBE\aubelash-landing" "C:\aubelash-landing"

# 2. 복사한 폴더로 이동
cd C:\aubelash-landing

# 3. node_modules 삭제 (깨진 상태라면)
Remove-Item -Recurse -Force .\node_modules -ErrorAction SilentlyContinue

# 4. 다시 설치
pnpm install

# 5. 서버 실행
pnpm run dev
```

### 📝 결과

- `C:\aubelash-landing` 폴더에서 정상적으로 설치 및 실행됨
- `http://localhost:3000`에서 페이지가 정상적으로 열림

---

## 2. 폴더 중복 문제

### 🔴 발생한 문제

- 프로젝트 폴더가 **2곳**에 존재:
  - `C:\Users\jihae\OneDrive\Desktop\개인작업\AUBE\aubelash-landing` (원본)
  - `C:\aubelash-landing` (복사본)
- `C:\aubelash-landing` 안에 또 `aubelash-landing` 폴더가 중첩되어 있음

### 🔍 원인

- `robocopy` 명령으로 복사할 때 중첩 폴더가 생성됨
- 어느 폴더에서 작업해야 할지 혼란

### ✅ 해결 방법

**메인 작업 폴더를 `C:\aubelash-landing`으로 통일**

```powershell
# 중첩 폴더 삭제
Remove-Item -Recurse -Force "C:\aubelash-landing\aubelash-landing" -ErrorAction SilentlyContinue
```

### 📝 결과

- 작업 폴더가 `C:\aubelash-landing` 하나로 통일됨
- Cursor에서 이 폴더만 열어서 작업하면 됨

---

## 3. 코드 문법 에러

### 🔴 발생한 에러

```
./components/booking.tsx:40:1
Parsing ecmascript source code failed
> 40 | }
     | ^
Unexpected token. Did you mean `{'}'}` or `&rbrace;`?
```

### 🔍 원인

- `booking.tsx` 파일에서 `<div>` 태그가 열렸는데 닫는 `</div>` 태그가 빠짐
- JSX 문법 오류

### ✅ 해결 방법

**닫는 태그 추가**

```tsx
// 수정 전
        </div>
    </section>
  );
}

// 수정 후
        </div>
      </div>  // ← 이 줄 추가
    </section>
  );
}
```

### 📝 결과

- 파싱 에러 해결
- 페이지가 정상적으로 렌더링됨

---

## 4. 테마송 파일 연결

### 🔴 발생한 문제

- 테마송 버튼을 클릭해도 음원이 재생되지 않음
- "음원 파일을 못 찾았어요" 에러 메시지

### 🔍 원인

- `theme-song.mp3` 파일이 OneDrive 폴더에만 있고, `C:\aubelash-landing\public\`에는 없음
- 서버는 `C:\aubelash-landing`에서 실행 중이라 파일을 찾지 못함

### ✅ 해결 방법

**음원 파일을 서버가 실행되는 폴더의 `public`에 넣기**

#### 📝 음원 파일 넣는 방법 (초보자용 - 단계별 가이드)

1. **Windows 탐색기 열기**
   - 작업 표시줄의 폴더 아이콘 클릭
   - 또는 `Windows 키 + E` 누르기

2. **다운로드 폴더에서 파일 찾기**
   - 왼쪽에서 "다운로드" 클릭
   - `Blink of Magic (AUBELASH).mp3` 파일 찾기

3. **파일 복사**
   - 파일에서 **우클릭** → **"복사"** 클릭

4. **프로젝트 public 폴더로 이동**
   - 탐색기 주소창에 아래 경로 입력 후 **Enter**:
     ```
     C:\aubelash-landing\public
     ```
   - 또는:
     - `C:\` 드라이브 열기
     - `aubelash-landing` 폴더 열기
     - `public` 폴더 열기

5. **파일 붙여넣기**
   - `public` 폴더 안의 **빈 공간**에서 **우클릭**
   - **"붙여넣기"** 클릭

6. **파일명 변경 (중요!)**
   - `Blink of Magic (AUBELASH).mp3` 파일에서 **우클릭**
   - **"이름 바꾸기"** 클릭
   - 이름을 **정확히** `theme-song.mp3`로 입력
   - **Enter** 키 누르기
   - ⚠️ 파일 확장자 `.mp3`는 그대로 두기!

7. **확인**
   - Cursor 왼쪽 파일 목록에서 `public` 폴더 열기
   - `theme-song.mp3` 파일이 보이면 완료!

8. **브라우저에서 테스트**
   - 브라우저에서 `http://localhost:3000` 열기
   - **`Ctrl + Shift + R`** (강력 새로고침)
   - 페이지 맨 위 Hero 섹션에서 **"샵 테마송 듣기"** 버튼 찾기
   - 버튼 클릭 → 음원이 재생되면 성공! 🎵

#### 🔧 문제 해결

- **파일이 안 보여요**
  - 파일 확장자 표시 확인: 탐색기 → 보기 → "파일 이름 확장자" 체크
  - `C:\aubelash-landing\public\` 폴더에 정확히 있는지 확인

- **이름 바꾸기가 안 돼요**
  - 파일이 다른 프로그램에서 열려 있지 않은지 확인
  - 파일을 닫고 다시 시도

- **여전히 재생이 안 돼요**
  - 파일명이 정확히 `theme-song.mp3`인지 확인 (대소문자 포함)
  - 서버가 `C:\aubelash-landing`에서 실행 중인지 확인
  - 브라우저를 완전히 닫았다가 다시 열기

#### ⚠️ 테마송 버튼을 눌렀는데 재생이 안 되는 경우

**증상**: 버튼을 클릭해도 아무 소리도 나지 않음

**원인 확인**:
- 파일이 **OneDrive 폴더**에만 있고, **서버 폴더(`C:\aubelash-landing\public\`)**에는 없을 수 있음
- 서버는 `C:\aubelash-landing`에서 실행 중이라, 그 폴더에 파일이 있어야 함

**해결 방법**:

1. **파일 위치 확인**
   - Cursor에서 `public` 폴더 열기
   - `theme-song.mp3` 파일이 보이는지 확인
   - 만약 OneDrive 폴더에서 Cursor를 열었다면, 서버 폴더에는 파일이 없을 수 있음

2. **파일 복사하기**
   - OneDrive 폴더의 `public\theme-song.mp3` 파일 찾기
   - 파일에서 우클릭 → "복사"
   - 주소창에 `C:\aubelash-landing\public` 입력 후 Enter
   - 빈 공간에서 우클릭 → "붙여넣기"

3. **확인**
   - `C:\aubelash-landing\public\` 폴더에 `theme-song.mp3` 파일이 있는지 확인
   - 브라우저에서 `Ctrl + Shift + R` (강력 새로고침)
   - 버튼 다시 클릭

**핵심**: 서버가 실행되는 폴더(`C:\aubelash-landing`)에 파일이 있어야 재생됨!

### 📝 결과

- 테마송 버튼 클릭 시 음원이 정상적으로 재생됨

---

## 5. 앞으로 작업할 때 주의사항

### ✅ 올바른 작업 방법

1. **Cursor에서 `C:\aubelash-landing` 폴더 열기**
   - File → Open Folder → `C:\aubelash-landing` 선택

2. **서버 실행 위치 확인**
   ```powershell
   cd C:\aubelash-landing
   pnpm run dev
   ```

3. **파일 수정 후 동기화 (필요시)**
   - OneDrive 폴더에서 수정했다면 `C:\aubelash-landing`으로 복사 필요
   - 하지만 **처음부터 `C:\aubelash-landing`에서 작업하는 게 가장 좋음**

### ❌ 하지 말아야 할 것

- ❌ OneDrive 폴더에서 `pnpm install` 또는 `pnpm run dev` 실행
- ❌ 두 폴더를 동시에 수정 (어느 게 최신인지 헷갈림)
- ❌ `node_modules` 폴더를 직접 수정

### 🔧 자주 사용하는 명령어

```powershell
# 서버 실행
cd C:\aubelash-landing
pnpm run dev

# 패키지 재설치 (문제 발생 시)
cd C:\aubelash-landing
Remove-Item -Recurse -Force .\node_modules -ErrorAction SilentlyContinue
pnpm install

# OneDrive → C:\ 복사 (필요시만)
robocopy "C:\Users\jihae\OneDrive\Desktop\개인작업\AUBE\aubelash-landing" "C:\aubelash-landing" /E /XD node_modules .next .git
```

---

## 📌 핵심 정리

1. **작업 폴더**: `C:\aubelash-landing` (OneDrive 밖)
2. **서버 실행**: 항상 `C:\aubelash-landing`에서
3. **파일 수정**: `C:\aubelash-landing`에서 직접 수정
4. **음원/이미지**: `C:\aubelash-landing\public\` 폴더에 넣기

---

## 🆘 문제 발생 시 체크리스트

- [ ] 서버가 `C:\aubelash-landing`에서 실행 중인가?
- [ ] `node_modules` 폴더가 제대로 설치되어 있는가?
- [ ] 코드에 문법 오류(닫는 태그 등)가 없는가?
- [ ] `public` 폴더의 파일 경로가 올바른가?
- [ ] 브라우저를 강력 새로고침(`Ctrl + Shift + R`)했는가?

---

**마지막 업데이트**: 2026년 2월 17일

