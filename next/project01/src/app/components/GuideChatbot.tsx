'use client'

import { useState, useEffect, useRef } from "react"
import styles from './GuideChatbot.module.scss'
type ChatMessage = {
    role : 'user' | 'assistant'
    content : string
}
const GuideChatbot = () => {
   const [open, setOpen] = useState(false)
   const [message, setMessage] =useState<ChatMessage[]>([
    {    role :  'assistant',
         content : '안녕하세요! 조선, 배움의 학습 방법과 메뉴를 안내해 드립니다.'
    }
  ])
     const [loading, setLoading] = useState(false)
     const [question, setQuestion] = useState('')

   const messageRef = useRef<HTMLDivElement | null>(null)
   // 질문이나 답변이 추가되면 맨 아래로 이동
    useEffect( ()=>{
            if(messageRef.current){
                messageRef.current.scrollTop = messageRef.current.scrollHeight
            }
    }, [message, loading])

    const  handleSend =  async ()=>{

        if(!question.trim()) return

        // input 에서 받은 question을 사용자라는 role붙여 사용하기
        const userMessage : ChatMessage= {
            role : 'user',
            content:question.trim()
        }
        
        setMessage( p => [...p, userMessage])
        setLoading(true)

        // 서버로 ( guide/route.ts)) 요청 ::: 사용자 질문을 받아서 openap에게 보내고 받는 역활
        try{
            const response = await fetch('/api/guide', {
                    method : 'POST',
                    headers : { "Content-Type" : "application/json"},
                    body : JSON.stringify({
                        question : userMessage.content
                    })
            })

            const data = await response.json()

            if(!response.ok){
                throw new Error(data.error  || '답변 요청 실패')
            }

        const botMessage : ChatMessage = {
            role : 'assistant',
            content : data.answer || '답변을 생성하지 못했습니다'
        }
            setMessage( p => [...p, botMessage])
        }catch(err){
                console.error('가이드 챗봇 오류 ', err)
                 setMessage( p => [...p, { role : 'assistant', content : '오류가 발생했습니다,  다시질문해주세요'}])
        }finally{
            setLoading(false)
        }
    }
  return (
    <aside aria-label="학습 이용 안내" className={styles.chatbot}>
      
        {
            open && (
                <div id="learning-guide">
                    <div>
                        <h3>배움 길잡이</h3>
                        <button aria-label="배움 길잡이 닫기" onClick={ () => setOpen(false)}>X</button>
                    </div>
                    <div className={styles.messsages}  ref={messageRef}>
                            {
                                message.map((item, index) =>(
                                    <p key={index}  className={ item.role === 'user' ? styles.userMessage : styles.answer}>
                                            {item.content}
                                    </p>
                                ))
                            }
                            <div>
                                <input aria-label="길잡이에게 물어볼 내용" type="text" placeholder="배움터 이용 방법을 물어보세요"
                                    value={question} onChange={(e) => setQuestion( e.target.value)}
                                    onKeyDown={ (e) => { 
                                        if(e.key === 'Enter'){
                                               handleSend()
                                        }
                                    }}
                                    disabled = { loading }
                                />
                                <button onClick={handleSend}>{ loading ? '대기중' : '전송'}</button>
                            </div>
                    </div>
                </div>
            )
        }

       <button className={styles.lanternButton} aria-label={open ? '배움 길잡이 닫기' : '배움 길잡이 열기'} aria-expanded={open} aria-controls="learning-guide" onClick={ () => setOpen(!open) }>
           <svg className={styles.lantern} viewBox="0 0 140 150" fill="none" aria-hidden="true">
             <defs>
               <linearGradient id="guide-lantern-blue" x1="60" y1="44" x2="116" y2="67" gradientUnits="userSpaceOnUse">
                 <stop stopColor="#244c62" /><stop offset=".48" stopColor="#618e9a" /><stop offset="1" stopColor="#25495d" />
               </linearGradient>
               <linearGradient id="guide-lantern-red" x1="60" y1="68" x2="116" y2="99" gradientUnits="userSpaceOnUse">
                 <stop stopColor="#883f37" /><stop offset=".48" stopColor="#ca7960" /><stop offset="1" stopColor="#8c423a" />
               </linearGradient>
               <radialGradient id="guide-lantern-glow">
                 <stop stopColor="#ffe8a3" stopOpacity=".6" /><stop offset="1" stopColor="#ffe8a3" stopOpacity="0" />
               </radialGradient>
             </defs>
             <g transform="translate(140 0) scale(-1 1)">
             <path d="M16 23H90" stroke="#473e2e" strokeWidth="6" strokeLinecap="round" />
             <path d="M17 22H89" stroke="#ae8f5d" strokeWidth="2" strokeLinecap="round" />
             <path d="M34 20V26M56 20V26M77 20V26" stroke="#645338" strokeWidth="3" />
             <g className={styles.lanternSwing}>
               <ellipse cx="90" cy="73" rx="39" ry="46" fill="url(#guide-lantern-glow)" />
               <path d="M90 23V33M83 39V36a7 7 0 0 1 14 0v3" stroke="#927247" strokeWidth="2" strokeLinecap="round" />
               <path d="M66 43Q90 33 114 43L119 68H61Z" fill="url(#guide-lantern-blue)" stroke="#344f52" strokeWidth="1.5" />
               <path d="M61 68H119L114 95Q90 104 66 95Z" fill="url(#guide-lantern-red)" stroke="#754b3c" strokeWidth="1.5" />
               <path d="M77 40Q72 68 77 98M103 40Q108 68 103 98M90 38V100" stroke="#f4ddb0" strokeOpacity=".35" strokeWidth="1.2" />
               <path d="M62 68H118" stroke="#e3c18a" strokeWidth="2.5" />
               <path d="M66 43Q90 36 114 43M66 95Q90 103 114 95" stroke="#ccb17b" strokeWidth="3" strokeLinecap="round" />
               <path d="M68 47Q90 41 112 47M68 91Q90 97 112 91" stroke="#f6deb0" strokeOpacity=".45" />
               <g className={styles.lanternTassel}>
                 <path d="M90 101V109" stroke="#ac8047" strokeWidth="2" />
                 <path d="M86 110L90 106L94 110L90 114Z" fill="#ba9455" stroke="#866536" />
                 <path d="M87 115L84 131M90 115V134M93 115L96 131" stroke="#b78b4e" strokeWidth="2" strokeLinecap="round" />
               </g>
             </g>
             </g>
           </svg>
           <span className={styles.lanternLabel}>배움 길잡이</span>
        </button> 
    </aside>
  )
}

export default GuideChatbot
