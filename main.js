import { ChzzkClient } from 'chzzk'

// 타겟 스트리머의 채널 ID (chzzk.naver.com/LIVE/채널ID)
const CHANNEL_ID = '55765611c5fc5ef088d66bf26da61eac'

async function run() {
    const client = new ChzzkClient()

    // 1. 해당 채널의 채팅 인스턴스 생성
    const chat = client.chat({
        channelId: CHANNEL_ID,
        pollInterval: 30 * 1000 // 방송 상태 변경 감지 주기 (기본값)
    })

    // 2. 채팅 수신 이벤트 핸들러 등록
    chat.on('chat', (chat) => {
        // 블라인드/클린봇 처리된 메시지 분기 처리
        const message = chat.hidden ? '[블라인드 처리된 메시지]' : chat.message
        const nickname = chat.profile?.nickname ?? '익명'

        // 터미널 출력
        console.log(`[${nickname}] ${message}`)
    })

    // (선택) 연결 완료 시 메시지
    chat.on('connect', () => {
        console.log('>>> 치지직 채팅 서버에 연결되었습니다.')
    })

    // 3. 채팅 서버 연결
    await chat.connect()
}

run().catch(console.error)