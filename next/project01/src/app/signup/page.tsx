'use client'

import { useState  } from "react"
import styles from './page.module.scss'


const SignUppage = () => {
     const [name, setName] = useState('')
     const [username, setUsername ] = useState('')
     const [password, setPassword] = useState('')

     const [message, setMessage ] = useState('')

     const fncSignup =  async () => {
            if(!name || !username || !password ) {
                 setMessage('학적 등록을 위해 별호, 아이디, 비밀번호를 모두 적어 주세요.')
                 return
            }

            try{
                const a = 'http://localhost:4000'
                const response = await fetch(`${a}/signup`, {
                    method : 'POST',
                    headers: {  'Content-Type' : 'application/json' },
                    body: JSON.stringify({
                        name : name,
                        username : username,
                        password : password
                    })
                } )

                const data = await response.json()

                setMessage(response.ok ? '학적 등록을 마쳤습니다. 서당 입장 메뉴에서 로그인해 주세요.' : data.message)

                if(response.ok){
                    setName('')
                    setUsername('')
                    setPassword('')
                }
            }catch{

                  setMessage('학적을 올리지 못했습니다. 잠시 후 다시 시도해 주세요.')
            }
     }

  return (
    <main className={styles.page}>
        <p className={styles.eyebrow}>朝鮮 · 배움의 첫걸음</p><h1>학적 등록 (회원가입)</h1><p>조선, 배움의 새 학우가 되어 보세요. 회원가입 후 함께 공부할 수 있습니다.</p>
        <div>
                <input type="text"  aria-label="별호 (닉네임)" autoComplete="nickname" placeholder="별호 (닉네임)" value={name} onChange={ (e) => setName(e.target.value)}  />
                 <input type="text"  aria-label="아이디" autoComplete="username" placeholder="아이디" value={username} onChange={ (e) =>setUsername(e.target.value)}  />
                <input type="password" aria-label="비밀번호" autoComplete="new-password" placeholder="비밀번호" value={password} onChange={ (e) => setPassword(e.target.value)}  />
                <button onClick={fncSignup}>새 학우로 등록하기</button>
                { message && (<p>{message}</p>)}
        </div>
    </main>
  )
}

export default SignUppage
