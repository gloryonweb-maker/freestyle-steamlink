# FreeLink — 더 프리스타일·삼성 TV용 스팀 스트리밍 앱

집에 있는 게임 PC의 **스팀 게임을 삼성 더 프리스타일(빔프로젝터)이나 삼성 스마트 TV로 스트리밍**하는 앱이에요.
앱을 켜면 PC에 자동으로 연결해서 **스팀 빅픽처 화면이 바로 떠요.** Steam Link 앱이랑 쓰는 느낌이 거의 같아요.

> 개인이 만든 비공식 앱이에요. Valve·Steam·삼성과 관계없어요.
> 오픈소스 [Moonlight](https://moonlight-stream.org) 삼성 TV 버전([moonlight-chrome-tizen](https://github.com/OneLiberty/moonlight-chrome-tizen))을 고쳐서 만들었어요. 라이선스는 GPL-3.0이에요.

## 왜 Steam Link가 아니라 이 앱이에요?

공식 Steam Link 앱은 2023년 12월에 삼성 TV 앱스토어에서 내려갔고, Steam Link 통신 방식은 공개돼 있지 않아요.
그래서 PC에는 무료 프로그램 **Sunshine**을 깔고, 프리스타일에서는 이 앱(Moonlight 방식)으로 받아요. Sunshine이 스팀 빅픽처를 띄워 주기 때문에 쓰는 화면은 Steam Link랑 같아요.

## 되는 기기

- 삼성 더 프리스타일 (1세대, 2세대)
- 삼성 스마트 TV (Tizen 5.5 이상, 대략 2020년 이후 모델)

## 1. 게임 PC 준비 (한 번만)

1. **Sunshine** 설치: [Sunshine 내려받기](https://github.com/LizardByte/Sunshine/releases/latest) → `sunshine-windows-installer.exe`
2. 설치 후 PC 브라우저에서 **https://localhost:47990** 접속 → 처음 한 번 아이디·비밀번호를 만들어요. (인증서 경고가 나오면 "고급 → 계속")
3. **Applications** 메뉴에 **Steam Big Picture**가 있는지 확인해요. (**Desktop**과 함께 기본으로 들어 있어요. 둘 다 지우지 마세요. 없으면 Add New → 이름 `Steam Big Picture`, 명령 `steam://open/bigpicture`)
4. PC와 프리스타일은 **같은 공유기(와이파이)** 에 있어야 해요. PC는 랜선 연결을 추천해요.

## 2. 프리스타일(TV)에 앱 설치

준비물: 윈도우 PC 1대 (프리스타일과 같은 와이파이), 휴대폰 **SmartThings 앱** (프리스타일 리모컨에는 숫자 버튼이 없어서 필요해요)

### 안드로이드 폰으로 설치 (PC 없이)

👉 **[FreeLink-Installer.apk 내려받기](https://github.com/gloryonweb-maker/freestyle-steamlink/releases/download/android/FreeLink-Installer.apk)** (안드로이드 폰에서 누르세요)

1. 내려받은 파일을 눌러 설치해요. "출처를 알 수 없는 앱" 허용 창이 뜨면 허용해요.
2. 폰과 프리스타일을 같은 와이파이에 두고 **FreeLink 설치** 앱을 열어 **FreeLink 설치하기**를 눌러요.
3. 앱이 프리스타일을 찾고, 개발자 모드 켜는 법과 **Host PC IP에 넣을 숫자(이 폰의 IP)** 를 보여 줘요. 그대로 따라 하면 다시 켜질 때 알아서 설치해요.
4. 끝나면 앱이 알려 주는 대로 Host PC IP를 `127.0.0.1`로 바꾸고 재부팅해요. (자동 업데이트용)

아이폰은 지원하지 않아요. 윈도우 PC로 설치하려면 아래를 따라 하세요.

### 2-1. 설치 프로그램 내려받기 (윈도우 PC)

👉 **[FreeLink-Installer.exe 내려받기](https://github.com/gloryonweb-maker/freestyle-steamlink/releases/latest/download/FreeLink-Installer.exe)**

실행하면 파란 "Windows의 PC 보호" 창이 뜰 수 있어요. **추가 정보 → 실행**을 누르세요.

### 2-2. 프로그램이 알려 주는 대로 개발자 모드 켜기

프로그램이 프리스타일을 자동으로 찾고, **넣어야 할 숫자(이 PC의 IP)** 와 그림 안내 창을 보여 줘요.

1. 프리스타일 메인(홈) 화면에서 **[앱]** 화면으로 들어가요.
2. 앱 화면을 맨 아래까지 내려서 **[앱 설정]** 을 골라요.
3. 휴대폰 **SmartThings 앱**의 프리스타일 리모컨으로 **123** 버튼 → 숫자판에서 **1 2 3 4 5** 를 차례로 눌러요. 개발자 모드 창이 나와요. (TV는 리모컨 숫자 버튼으로 바로 12345)

   <img src="installer/guide/step1-123.jpg" width="260"> <img src="installer/guide/step2-12345.jpg" width="260">

4. 개발자 모드를 **켜기(On)**, **Host PC IP** 칸에 프로그램이 보여 준 숫자를 넣어요.
5. **확인** → 프리스타일 재부팅. 다시 켜지면 프로그램이 알아서 설치를 마쳐요. (1~2분)

### 2-3. 마지막 설정 한 번 (자동 업데이트)

1. 다시 메인 화면 → **[앱]** → 맨 아래 **[앱 설정]** 에서 SmartThings 리모컨의 **123** → **1 2 3 4 5**
2. 개발자 모드는 켜 둔 채로, **Host PC IP** 를 **`127.0.0.1`** 로 바꿔요.
3. **확인** → 재부팅

이렇게 해 두면 FreeLink에 들어 있는 백그라운드 서비스가 앱을 켤 때마다 새 버전을 확인해서 **알아서 설치**해요.

> 이미 CloudPlay를 설치하고 Host PC IP를 127.0.0.1로 해 둔 프리스타일이라면, 설치할 때만 Host PC IP를 이 PC(폰)의 IP로 바꿨다가 설치 후 다시 127.0.0.1로 돌려 두면 돼요. 두 앱의 자동 업데이트가 같이 작동해요.

### 2-4. Tizen Studio로 직접 설치 (개발자용)

```bash
sdb connect <프리스타일 IP>
tizen install -n FreeLink.wgt -t <기기 이름>   # sdb devices 로 기기 이름 확인
```
`FreeLink.wgt`는 [릴리스](https://github.com/gloryonweb-maker/freestyle-steamlink/releases/latest)에 있어요.

## 3. 처음 연결 (한 번만)

1. 앱 목록에서 **FreeLink** 를 켜요. 같은 와이파이의 게임 PC가 자동으로 보여요. (안 보이면 **PC 추가**로 PC의 IP를 넣어요)
2. PC를 고르면 **PIN 4자리**가 떠요. PC 브라우저 **https://localhost:47990 → PIN** 메뉴에 넣어요.
3. 연결되면 **Steam Big Picture**를 고르면 끝이에요.

그다음부터는 **FreeLink를 켜기만 하면 PC에 자동 연결 → 스팀 빅픽처가 바로 떠요.**
(위쪽 메뉴의 🎮 버튼으로 "켜면 바로 스팀 실행"을 끌 수 있어요.)

## 조작

- 게임은 **블루투스 게임패드**(엑스박스·듀얼센스 등)를 프리스타일에 연결해서 해요.
- 리모컨 **뒤로가기**: 게임 중에는 PC로 ESC를 보내요.
- 메뉴 열기: 게임패드 가운데 **엑박 버튼** (안 되면 **뒤로(View) + 시작(Menu)** 를 1초 동안 같이 누르기).
  - **종료하기**: 스팀 빅픽처까지 끄고 앱을 닫아요. 다음에 켜면 빅픽처가 새로 열려요.
  - **스팀 메뉴 열기**: 빅픽처의 스팀 메뉴를 열어요. (단축키 Ctrl+1과 Shift+Tab을 보내요)
  - 메뉴는 게임패드 **십자키나 왼쪽 스틱**으로 움직이고 **A**로 골라요. **B**는 계속하기예요.
- 앱을 켤 때마다 **빅픽처가 열려요.** 연결되면 PC에서 실행 창(Win+R)을 잠깐 열어 빅픽처를 켜요. 종료하기를 누르지 않고 앱만 껐다면 하던 게임은 PC에 그대로 있어요.
- 스트리밍만 끊기: 게임패드 **LB + RB + 뒤로(View) + 시작(Menu)** 를 같이 누르거나 리모컨 **빨간 버튼**(있는 경우)을 눌러요. 앱을 끄지 않고 목록에서 **Steam Big Picture**를 다시 고르면 보던 화면이 이어서 나와요.
- 끊기면 위쪽 메뉴에서 해상도 720p, 화질(비트레이트) 10~15Mbps로 낮춰 보세요. 프리스타일은 1080p 60FPS, H264가 가장 무난해요.

## 업데이트

Host PC IP를 `127.0.0.1`로 해 뒀다면 앱을 켤 때 새 버전이 **알아서 설치**돼요. (설치 중이라는 안내가 뜨고 1~2분 뒤 앱이 꺼지면 다시 켜세요)

## 안 될 때

- **프리스타일을 못 찾아요**: 프리스타일이 켜져 있고 PC와 같은 와이파이인지 확인하세요. 프리스타일 IP(설정 → 일반 → 네트워크 → 네트워크 상태)를 프로그램에 직접 넣어도 돼요.
- **"연결되면 이어서 설치해요"에서 멈춰요**: Host PC IP에 프로그램이 보여 준 숫자를 정확히 넣고 재부팅했는지 확인하세요.
- **앱에서 PC가 안 보여요**: PC에서 Sunshine이 켜져 있는지, 윈도우 방화벽이 Sunshine을 막지 않는지 확인하세요.
- **화면이 검게 나와요**: 영상 코덱을 H264로 두고 앱을 껐다 켜 보세요.

## 구조 (만드는 사람용)

- `wasm/`, `static/`, `res/` : 앱 화면과 스트리밍 코드 (Moonlight 삼성 TV 버전을 고친 것)
  - `wasm/platform/index.js` : 자동 연결·스팀 자동 실행 (`maybeQuickStart`, `findSteamApp`)
  - `res/config.xml` : 앱 정보 (`FrstySteam.FreeLink`)
- `moonlight-common-c/`, `opus/`, `h264bitstream/`, `libgamestream/` : 스트리밍 라이브러리
- `service-src/` : 백그라운드 서비스. GitHub 최신 릴리스를 확인해서 TV에서 직접 설치해요 (127.0.0.1:8097, `wasm/platform/updater-client.js`가 불러요).
- `installer/` : 윈도우 설치 프로그램 (`FreeLink-Installer.exe`)
- `android/` : 안드로이드 설치 앱 (`FreeLink-Installer.apk`). `build-android.yml`이 빌드해서 `android` 릴리스에 올려요.
- `.github/workflows/build-app.yml` : main에 올라가면 WASM 빌드 → 서비스 빌드 → .wgt 서명 → 설치 프로그램까지 만들어 릴리스(v1.0.x)에 올려요.

원래 Moonlight 설명은 [README.moonlight.md](README.moonlight.md)에 있어요.
