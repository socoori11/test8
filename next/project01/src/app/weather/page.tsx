'use client'

import { useState } from "react"
import type { WeatherData } from "@/types/weather"
import styles from './page.module.scss'


const WeatherPage = () => {
  const [city, setCity] = useState('Seoul');
  const [ loading, setLoading ] = useState(false)
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [error, setError] = useState('')

  const funWeather = async () => {
        if( !city.trim()) {
          return ;
        }

        try{
          setLoading(true)
          setError('')
          setWeather(null)

          const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`)
          if(!res.ok){
            throw new Error("날씨 요청 실패")
          }

          const data: WeatherData = await res.json()
          setWeather(data)

        }catch{
            setError("관측 소식을 불러오지 못했습니다. 도시 이름을 확인하고 다시 시도해 주세요.")

        }finally{
             setLoading(false)
        }
  }

  return (
    <main className={styles.page}>
          <div className={styles.title}>
               <p>朝鮮 · 오늘의 하늘을 살피다</p>
               <h1>하늘 관측소</h1>
               <span>옛 관상감이 하늘을 살피던 마음으로, 오늘의 날씨를 확인해 보세요. 현재 도시의 영문 이름을 입력해 주세요.</span>
          </div>
          <div className={styles.searchBox}>
                <input  type="text" aria-label="현재 도시의 영문 이름" placeholder="예: Seoul" value={city}
                  onChange = { (e) =>setCity(e.target.value) } />
                  <button onClick={funWeather}  disabled = {loading}> 
                    { loading ? "하늘을 살피는 중..." : "오늘의 하늘 살피기"}  
                  </button>
          </div>
          {
            error && (
              <div>{error}</div>
            )
          }

          {  weather && (
              <div>
                    <h2>{ weather.name}</h2>
                    <p>{weather.weather[0].description}</p>
                    <p>기온 {weather.main.temp} °C</p>
                    <p>바람 {weather.wind.speed} m/s</p>
              </div>
          )
          }
    </main>
  )
}

export default WeatherPage
