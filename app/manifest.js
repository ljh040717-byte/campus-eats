// 📱 홈 화면에 추가하면 앱처럼 열리게 하는 설정 (PWA)
export default function manifest() {
  return {
    name: '골라밥 -공릉편-',
    short_name: '골라밥',
    description: '오늘 뭐 먹지? 학교 근처 맛집을 골라주는 귀여운 밥 지도',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFF4E4',
    theme_color: '#FF6B5A',
    lang: 'ko',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
