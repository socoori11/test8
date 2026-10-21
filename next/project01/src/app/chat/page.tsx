import { Suspense } from 'react'
import ChatPage from '../chart/page'

const Chat = () => <Suspense fallback={<p>사랑방 문을 여는 중입니다…</p>}><ChatPage /></Suspense>

export default Chat
