'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import type { LoginResponse } from '@/types/auth'
import styles from './page.module.scss'

const Loginpage = () => {
  const router =  useRouter()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const fncLogin = async () => {
        try{
            const response = await fetch('http://localhost:4000/login', {
                  method : 'POST',
                  headers : { 'Content-Type' : 'application/json'},
                  body:JSON.stringify({
                    username : username,
                    password : password
                  })
            })
            const data :LoginResponse = await response.json()
            if(!response.ok){
              setMessage( data.message )
              return
            }

            if(data.user){
              localStorage.setItem("name", data.user.name)
            }

            router.push('/chat')
        }catch{
              setMessage( '서당 문을 열지 못했습니다. 잠시 후 다시 입장해 주세요.' )
        }
  }

  const fncNaver = ()=>{
      window.location.href = `${process.env.NEXT_PUBLIC_SERVER_URL}/auth/naver`
  }
  const fncKakao = ()=>{
      window.location.href = `${process.env.NEXT_PUBLIC_SERVER_URL}/auth/kakao`
  }

  return (
    <main className={styles.page}>
         <p className={styles.eyebrow}>朝鮮 · 다시 잇는 배움</p><h1>서당 입장 (로그인)</h1><p>반갑습니다, 학우님. 로그인하고 배움을 이어가세요.</p>

         <div>
            <input aria-label="아이디" autoComplete="username" type="text" placeholder="아이디" value={username} onChange={ (e) => setUsername(e.target.value) } />
            <input aria-label="비밀번호" autoComplete="current-password" type="password" placeholder='비밀번호' value={password} onChange={ (e) => setPassword(e.target.value) } />
            <button onClick={fncLogin} >서당에 들어가기</button>
            <div>
                <button onClick={fncNaver}>네이버로 입장</button>
                <button onClick={fncKakao}>카카오로 입장</button>
            </div>
            { message && ( <p>{message}</p>) }
         </div>
    </main>
  )
}

export default  Loginpage
