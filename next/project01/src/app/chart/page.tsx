'use client'

import { Suspense, useState, useEffect, useRef } from "react"
import { useSearchParams } from "next/navigation"
                // http://localhost:3000/chat?name=홍길동
import Cube from "../components/Cube"                
import styles from './page.module.scss'

type ChatMessage = {
    name : string
    message : string
}

const Chatpage = () => {
   const searchParams = useSearchParams()
   const [name, setName] = useState('')
   const [message, setMessage] = useState('')
   const [messages, setMessages] = useState< ChatMessage[]>([])

   const socketRef  = useRef<WebSocket | null>(null) 
   // WebSocket 은 브라우져 기본기능이라 임포트 하지 않아도 사용 가능, 
   // socketRef 변수는 실제 웹소켓 연결을 위한 임의의 변수  :::: 웹소켓 연결을 위한 보관함
   
   // 로그인 사용자 이름 가져오기
  useEffect( () =>{

    // 소셜 로그인 이름 가져오기
      // http://localhost:3000/chat?name=홍길동
   const socialName = searchParams.get("name") // name이란 변수의 값을 가지고 옴
    if(socialName){
      setName(socialName)
      localStorage.setItem("name", socialName)
    }

    // 일반로그인 이름 가져오기
        const gName = localStorage.getItem("name")
        if(gName){
          setName(gName)
        }
  }, [ searchParams ])


  // 웹소켓 서버 연결
useEffect( ()=>{
    // 이미 존재하는(express에서 만들어진 ) WebSocket 서버에 접속
    const socket = new WebSocket('ws://localhost:4000')
    socketRef.current =  socket
    socket.onopen = () =>{
      console.log('채팅 서버 연결')
    }

    // 실시간 메세지 받기
    socket.onmessage = (e) =>{
      const data:ChatMessage = JSON.parse(e.data)
      setMessages( (item) => [ ...item, data ])
    }

    socket.onclose = () =>{
      console.log('채팅 서버 연결 종료')
    }

    return ()=>{
      socket.close();
    }
},[])

    // 실시간 메세지 보내기
 const sendMessage = () =>{
      if(!name.trim()){
        return
      }

      if(!message.trim()){
        return
      }
      if( socketRef.current?.readyState !== WebSocket.OPEN ){
                return
      }


      const data : ChatMessage = {
        name: name,
        message : message
      }

       socketRef.current?.send(
          JSON.stringify(data)
       )

       setMessage('')
 }
  return (
    <main className={styles.page}>
         <div>
              <p>朝鮮 · 학우들과 나누는 이야기</p>
              <h1> 사랑방 담소 </h1>
         </div>

         <p className={styles.description}>조선의 인물과 사건에 관해 궁금한 점을 학우들과 나누는 실시간 채팅 공간입니다.</p>
         <Cube />

         <section>
             <div>
                  함께하는 학우 : <strong>{ name || '서당 입장이 필요합니다'}</strong>
             </div>

             {/* 사랑방 담소 메세지  */}
             {
                 messages.map( (item, index) => (
                    <div key={index} >
                        <strong> {item.name}</strong>
                        <p>{item.message}</p>
                    </div>
                 ))
             }

             {/*  나의 메세지 입력  */}
             <div>
                  <input type="text" aria-label="담소 내용" placeholder="오늘 배운 조선 이야기를 나눠 보세요" value={message} onChange={ (e) => setMessage( e.target.value) }
                    onKeyDown={ (e) =>{
                       if( e.key ==="Enter"){  sendMessage() }
                    }}
                  />
                  <button  onClick={ sendMessage }>이야기 건네기</button>
             </div>
         </section>
    </main>
  )
}

const ChatPage = () => (
  <Suspense fallback={<p>사랑방 문을 여는 중입니다…</p>}>
    <Chatpage />
  </Suspense>
)

export default ChatPage
