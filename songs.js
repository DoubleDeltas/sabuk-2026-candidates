/* ============================================================
   ✏️ 곡 데이터 — 이 파일만 수정하면 돼요
   ------------------------------------------------------------
   한 곡 = { ... } 하나. 아래 예시를 복사해서 SONGS 안에 붙여넣으세요.
   형식: 한 줄에 필드 하나, `이름: 값,` (콜론 뒤 한 칸).
   필드 순서: g, no, reg, artist, title, link, len, known, start, end, fade, loop, loud, flash, embed, caption, cover, color, note
   note는 맨 끝에 두고 백틱(`)으로 감싸요. 여는 백틱 뒤와 닫는 백틱 앞에서 줄을 바꾸고,
   본문은 다른 필드보다 한 단계 더 들여 써요. 공통 들여쓰기와 앞뒤 빈 줄은 페이지가 알아서 지워요.
   곡과 곡 사이는 빈 줄 하나.

   g      : 그룹  "a"=α 알파  "b"=β 베타  "g"=γ 감마  "d"=δ 델타  "e"=ε 엡실론  "-"=Closed Channel
   no     : 등록한 순서대로 채널마다 매긴 번호 (예: "a1", "b3"). 카드 오른쪽에 #α1처럼 표시
   reg    : 신청곡 시트에 등록된 번호 (예: 171). 생략하면 "-"로 표시
   artist : 아티스트
   title  : 곡 제목
   link   : 유튜브 링크
   len    : 길이 (생략 가능, 예: "4:32")
   note   : 한줄평 (글 안에 [보이는 글자](https://주소) 로 쓰면 링크가 돼요.
            줄 앞에 "# " 을 붙이면 그 줄이 크게, "## " 은 조금 크게, "### " 은 살짝 크게 보여요.
            줄 앞에 "> " 을 붙이면 인용 블록이 돼요. 이어진 "> " 줄은 한 블록으로 묶여요)
   known  : 마전이 알 것 같으면 true (생략 가능)
   cover  : 자켓 이미지 주소 (생략하면 유튜브 썸네일을 자동으로 씀)
   color  : 카드 하이라이트 색 (예: "#4a3a78"). 카드 높이 50% 지점부터 아래로 갈수록 이 색이 돼요

   ▶ 오른쪽 임베드 (모두 생략 가능)
   start  : 시작 지점 (예: "1:21" 또는 81)
   end    : 끝 지점 (생략하면 곡 끝까지. start "0:00" + end 생략이면 "FULL SONG"으로 표시돼요)
   fade   : 페이드 인/아웃 길이(초) (예: 3)
   loop   : 구간 반복이면 true
   loud   : 소리가 큰 곡이면 true (하이라이트 옆에 ⚠︎ dB 데시벨 경고 표시)
   flash  : 영상에 번쩍임이 있으면 true (하이라이트 옆에 ⚠︎ Ps 광과민성 경고 표시)
   embed  : false로 하면 임베드를 숨김
   caption: 재생하면 이 언어 자막을 자동으로 켜요. 유튜브 언어 코드 (예: "ko", "en", "ja")

   예시)
   {
     g: "a",
      artist: "아티스트",
     title: "곡 제목",
     link: "https://www.youtube.com/watch?v=...",
     start: "1:21",
     end: "1:50",
     fade: 3,
     loop: true,
     color: "#2f5a3e",
     note: `
       첫 줄

       둘째 문단
     `,
   },
   ============================================================ */
const SONGS = [
  {
    g: "-",
    no: "g1",
    artist: "Silentroom vs. Frums",
    title: "Aegleseeker, over the Horizon",
    link: "https://www.youtube.com/watch?v=6atS7dyEmTY",
    start: "4:19",
    end: "5:00",
    fade: 3,
    loop: true,
    loud: true,
    cover: "covers/aegleseeker.jpg",
    color: "#4a3a78",
    note: `
      > "And in that light I find deliverance."
      > "그리고 그 빛 속에서 나는 구원을 찾는다."

      리듬게임 ARCAEA의 간판 수록곡, 작년 30강까지 올라갔던 [Aegleseeker](https://www.youtube.com/watch?v=wq7BdtAFU5w)의 또 다른 풀 버전.
      이 곡의 작곡가는 Silentroom과 Frums 두 명으로, 작년 출품한 것은 Silentroom의 확장판인 "Afterworld" 버전이었다.

      이번 싸벅에선 Frums의 "Over the Horizon" 버전을 소개한다.
      Frums의 야성은 작년 59강 [XNOR XNOR XNOR](https://www.youtube.com/watch?v=3qnrewFcnQs)의 월화수목금토일로 증명되었다. 이제 그가 말아주는, 빛 속에서 구원을 찾는 이의 전자적 질규(窒叫)를 들어보라.
    `,
  },

  {
    g: "a",
    no: "a1",
    reg: 171,
    artist: "Rabpit",
    title: "Dream",
    link: "https://www.youtube.com/watch?v=UtAkwAYXcZo",
    start: "2:12",
    end: "2:53",
    fade: 3,
    loop: true,
    cover: "covers/dream.jpg",
    color: "#2f5a3e",
    note: `
      "이곳은 아주 아름답고, 애절한 꿈 속이다."

      리듬게임 DEEMO를 플레이하는 모든 유저가 처음 마주하는 이 곡은
      2분이라는 짧은 시간 안에 유저들에게 그 게임의 아이덴티티를 온전히 전달했다.

      그리고 나 또한 12년 전부터 그 꿈 속을 유영하고 있다.
      깨지 않아도 되지 않을까.
    `,
  },

  {
    g: "d",
    no: "d1",
    reg: 179,
    artist: "NieN",
    title: "Stay Alive",
    link: "https://www.youtube.com/watch?v=9ERe9FTCg8Y",
    start: "0:58",
    end: "1:27",
    fade: 3,
    loop: true,
    flash: true,
    cover: "covers/stayalive.jpg",
    color: "#7a2a33",
    note: `
      2023년 작곡된 이 곡은 리듬게임 DJMAX RESPECT V의 EXTENSION 4 DLC에 수록되었다.
      AI 사용 논란이 지금보다 더 거셌던 당시,
      배경 애니메이션(BGA)에 Midjourney를 사용했음에도 큰 호응을 얻었다.

      범람하는 매체의 홍수에서 가치를 가지는 것은 적절한 메시지가 아닐까?
    `,
  },

  {
    g: "d",
    no: "d2",
    reg: 180,
    artist: "Frums",
    title: "Absolute Zero",
    link: "https://www.youtube.com/watch?v=sBhVo-E6ug4",
    start: "1:06",
    end: "1:55",
    fade: 3,
    loop: true,
    cover: "covers/vignette.jpg",
    color: "#0b0b0d",
    note: `
      꿈꾸던 어른이 되었나요?

      한 해를 갈무리하는 연말이 점점 더 싸늘하게 느껴지는 것은
      그저 허송세월로 보내며 움츠러들었던 내 시간들이 부끄럽기 때문이겠지요.

      내가 즐거워하며 이룬 것들은 고집과 짐이 되고,
      무너지는 삶에 동화되고,
      시간이 흘러가며 내가 할 수 없는 것이 늘어나고 정해진 길이 뭔지 깨달을 때마다

      외치고 싶었습니다. 그래도 사랑은 있을 거라고.
    `,
  },

  {
    g: "a",
    no: "a2",
    reg: 172,
    artist: "Hayato Sumino",
    title: "White Keys",
    link: "https://www.youtube.com/watch?v=REPd5yQaLe8",
    start: "0:00",
    fade: 3,
    loop: true,
    cover: "covers/whitekeys.jpg",
    color: "#ffffff",
    note: `
      베일 속에 감싸인 장난스러운 축복이 심장을 간지르는 느낌
    `,
  },

  {
    g: "a",
    no: "a3",
    reg: 173,
    artist: "Hayato Sumino",
    title: "frostline",
    link: "https://www.youtube.com/watch?v=uvebFH0thek",
    start: "2:11",
    end: "2:40",
    fade: 3,
    loop: true,
    cover: "covers/frostline.jpg",
    color: "#6f9cc0",
    note: `
      (싸벅음추 리스트 업 중) 우연히 처음 들었는데 듣자마자 지나칠 수 없었음.
      눈앞에 요정이 보임...
    `,
  },

  {
    g: "b",
    no: "b1",
    reg: 175,
    artist: "Nhato",
    title: "Dear Eternity",
    link: "https://www.youtube.com/watch?v=ojU8W_ZgAjs",
    start: "2:30",
    end: "3:15",
    fade: 3,
    loop: true,
    cover: "covers/deareternity.jpg",
    color: "#1b4f7a",
    note: `
      유튜브가 알고리즘으로 내려준 곡임...

      심해처럼 깔리는 앰비언트와 온갖 수생생물들의 노이즈의 위로 얼음장처럼 깨지는 피아노가 인상적.
    `,
  },

  {
    g: "g",
    no: "g2",
    reg: 176,
    artist: "Ssimille",
    title: "미르",
    link: "https://www.youtube.com/watch?v=O6CJbBVuMDE",
    start: "1:17",
    end: "1:55",
    fade: 3,
    loop: true,
    cover: "covers/myrh.jpg",
    color: "#a9c6e0",
    note: `
      국악을 EDM에 말아서 드셔보시겠습니까?
      # 얼쑤!
    `,
  },

  {
    g: "-",
    no: "b2",
    artist: "Lena Raine",
    title: "Eld Unknown",
    link: "https://www.youtube.com/watch?v=G49EncT1T14",
    start: "2:41",
    end: "3:30",
    fade: 3,
    loop: true,
    cover: "covers/trickytrials.jpg",
    color: "#3f7470",
    note: `
      깊다... 깊어...

      시련의 회당을 거닌다. 구리로 된 퍼즐이 발에 채이며 울리는 순진한 똑딱거림과 깊은 울림에 당신의 탐구심이 동하는 것이 들리지 않는가?
    `,
  },

  {
    g: "a",
    no: "a4",
    reg: 174,
    artist: "a_hisa",
    title: "Rainy Waltz",
    link: "https://www.youtube.com/watch?v=IOz7xI7mofw",
    start: "0:52",
    end: "1:15",
    fade: 3,
    loop: true,
    cover: "covers/rainywaltz.jpg",
    color: "#4c98ba",
    note: `
      기쁠 때 들으면 기쁘고 슬플 때 들으면 슬프게 들리는 이상한 곡
    `,
  },

  {
    g: "d",
    no: "d3",
    reg: 181,
    artist: "Ariyou feat. 重音テト",
    title: "ニセモノの檻",
    link: "https://www.youtube.com/watch?v=ITRT9zXCc0k",
    start: "0:00",
    end: "0:23",
    fade: 3,
    loop: true,
    cover: "covers/nisemononoori.jpg",
    color: "#ea1861",
    note: `
      테토를 일렉트릭 스윙에 찍어드시겠습니까?
    `,
  },

  {
    g: "g",
    no: "g3",
    reg: 177,
    artist: "Sakuzyo",
    title: "Lost Memory -Reprise-",
    link: "https://www.youtube.com/watch?v=AZVaAhq9wgQ",
    start: "1:22",
    end: "2:05",
    fade: 3,
    loop: true,
    cover: "covers/selfremixes.jpg",
    color: "#e27e7e",
    note: `
      Sakuzyo가 자신의 곡인 [Lost Memory](https://www.youtube.com/watch?v=_oq9UAV028U)를 셀프 리믹스함.

      우리에겐 있지도 않은 노스탤지어에 대한 파워가 느껴짐.
    `,
  },

  {
    g: "e",
    no: "e1",
    reg: 182,
    artist: "Frums",
    title: "Infinityyyy",
    link: "https://www.youtube.com/watch?v=wV5V23yAQOc",
    start: "3:27",
    end: "4:30",
    fade: 3,
    loop: true,
    cover: "covers/metacontinues.jpg",
    color: "#2a2a2d",
    note: `
      반물질 캘 때 듣기 좋은 LSD.
      무한이란 얼마나 무한한가.
    `,
  },

  {
    g: "e",
    no: "e2",
    reg: 183,
    artist: "sasakure.‌UK × TJ.hangneil",
    title: "raputa",
    link: "https://www.youtube.com/watch?v=xkuhv2PCqrw",
    start: "1:37",
    end: "2:23",
    fade: 3,
    loop: true,
    cover: "covers/raputa.jpg",
    color: "#e0201b",
    note: `
      > 𐎼𐎠𐎱𐎹𐎢𐎫𐎠

      조영햄이 하는 리듬겜 maimai의 히든보스곡이라는데 자세한건 ㅁㄹㅋㅋ
      자세한 설정은 [이 아저씨](https://www.youtube.com/watch?v=h9aolqWKKx0)가 잘 설명해줄거임
    `,
  },

  {
    g: "g",
    no: "g4",
    reg: 178,
    artist: "Gareth Coker feat. Aeralie Brighton",
    title: "Light of Nibel",
    link: "https://www.youtube.com/watch?v=t6vWDz5NzOY",
    start: "1:23",
    end: "1:57",
    fade: 3,
    loop: true,
    cover: "covers/ori.jpg",
    color: "#1d69c9",
    note: `
      세상에서 가장 아름다운 게임 중 하나라고 생각하는 오리와 눈먼 숲(Ori and the Blind Forest) 크레딧 브금.
      사운드트랙의 주요 멜로디를 리마인드하면서 대서사시의 막을 내린다.

      솔직히 게임은 까먹었지만 브금만큼은 영원히 갖고 갈 거 같은 역작임.
    `,
  },

  {
    g: "b",
    no: "b3",
    reg: 187,
    artist: "Ice",
    title: "Pandora's Box",
    link: "https://www.youtube.com/watch?v=6c--qKTY8eA",
    start: "1:28",
    end: "2:22",
    fade: 3,
    loop: true,
    cover: "covers/adpiano5.jpg",
    color: "#885d96",
    note: `
      동화 속, 잠들어 있는 판도라의 상자를 열어버린 아이들이 마법에 휘말리게 되는 한 편의 우화.
      상자에 남아있는 건 분명 영원히 닳지 않는 순수한 희망일 것이다.
    `,
  },

  {
    g: "d",
    no: "d4",
    reg: 188,
    artist: "Pure 100% / KASA",
    title: "Won't Back Down",
    link: "https://www.youtube.com/watch?v=rc3p4rVa77M",
    start: "0:34",
    end: "1:23",
    fade: 3,
    loop: true,
    caption: "ko",
    cover: "covers/wontbackdown.jpg",
    color: "#89c7dd",
    note: `
      > We won't back down.
      > 우린 포기하지 않아.

      포터 로빈슨을 2분 13초 안에 꽉 눌러담은 느낌.
    `,
  },
];
