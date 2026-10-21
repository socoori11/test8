'use client'

import { useState } from "react"
import { studyData } from "@/data/studyData"
import type { AiResponse, Studymode } from '@/types/study'
import styles from './page.module.scss'

/*  openai 활용시
    프론트(html, react) 에서 유저에게 data를 받습니다  ->
   서버에게 전송(로컬) :: 내 서버에게  ->
   로컬서버가 openai에게 data를 전송하고 응답을 받는다 ->
   로컬서버가 프론트에게 받은 응답을 다시 전송해 준다   */

const Studypage = () => {
    const [mode , setMode] = useState<Studymode>('explain');
    const [message, setMessage ] = useState('')  // 사용자의 질문
    const [answer, setAnswer] = useState('') //답변
    const [loading, setLoading]  = useState(false)
    const [quizAnswer] = useState('')  // ai가 만들어낸 퀴즈
    const [showAnswer, setShowAnswer] = useState(false) // ai가 만든 퀴즈의 답변이 있으면 보여주고 그렇지 않으면 감추는

   const funcquiz = async () => {
      if(!message.trim()){
        setAnswer('질문을 입력해주세요')
        return
      }

      try{
        setLoading(true)
        setAnswer('')

        const res = await fetch("/api/ai", {
             method : "POST",
             headers : {"Content-Type" : "application/json",} ,
             body : JSON.stringify({
                 message,
                 mode,
             })
        })

        if( !res.ok) {
            throw new Error("ai 요청 실패")
        }

        const data :  AiResponse = await res.json()
        
        setAnswer( data.answer);

      }catch {
           setAnswer( 'ai 답변을 가져오지 못했습니다');
      }finally{
            setLoading(false)
      }
   }
  return (
    <main className={styles.page}>
           <div className={styles.title}>
                    <p>朝鮮 · AI 역사 학습실</p>
                    <h1>조선시대 역사 학습</h1>
                    <span>학습 방식을 선택하고 질문을 입력하세요</span>
           </div>
          <section>
               <h2>학습방법</h2>
               <div className={styles.modeButtons}>
               {
                   studyData.map( (item) => (
                      <button key={item.id} aria-pressed={mode === item.mode} disabled={loading} onClick={ () =>setMode(item.mode) }>
                              <strong>
                                  {item.title}
                              </strong>
                              <p>{item.description}</p>
                      </button>
                   ))
               }
               </div>
               <div>
                   <label htmlFor="message">질문</label>
                   <textarea id="message" placeholder="예시: 세종대왕의 업적, 임진왜란의 원인, 대동법 문제"
                      value={message} onChange={ (e) => setMessage(e.target.value)}
                   />
               </div>

               <button onClick={funcquiz} disabled={loading} >
                     { loading ? "답변 생성중" : "질문하기" }
                </button>
          </section>

          {
            answer && (
              <section>
                    <h2>ai 답변</h2>
                    <p>
                      {answer}
                    </p>
                    {
                       mode === 'quiz' &&  quizAnswer &&  (
                          <>
                              <button onClick={ () => setShowAnswer(!showAnswer)}>
                                      {showAnswer ? '정답숨기기' : '답변보기' }
                              </button>

                              {
                                 showAnswer && (
                                  <p> {quizAnswer} </p>
                                 )
                              }
                          </>
                       )
                    }
              </section>
            )
          }
    </main>
  )
}

export default Studypage
