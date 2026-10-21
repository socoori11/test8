import { studyData } from '@/data/studyData'
import StudyCard from './components/StudyCard'
import Link from 'next/link'
import styles from './page.module.scss'

const titleCharacters = (text: string, start: number, emphasized = false) =>
  Array.from(text).map((character, index) => (
    <span key={start + index} className={emphasized ? styles.emphasizedCharacter : styles.titleCharacter}
      style={{ animationDelay: (start + index * (emphasized ? 1.2 : 0.45)) + 's' }}>
      {character}
    </span>
  ))

const Home = () => (
 <main className={styles.page}>
  <section className={styles.hero}>
   <div><p className={styles.eyebrow}>朝鮮 · 조선시대 역사 학습</p><h1 className={styles.heroTitle} aria-label="옛날의 질문에서, 오늘의 배움을 찾다."><span aria-hidden="true">{titleCharacters('옛날의', 0)}{' '}{titleCharacters('질문', 1.35, true)}{titleCharacters('에서,', 3.75)}<br />{titleCharacters('오늘의', 5.1)}{' '}{titleCharacters('배움', 6.45, true)}{titleCharacters('을', 8.85)}{' '}{titleCharacters('찾다.', 9.3)}</span></h1><p className={styles.description}>나라를 세운 순간부터 백성의 일상까지.<br />조선의 인물과 사건을 AI와 함께 차근차근 알아보세요.</p><Link className={styles.primary} href="/study">조선 역사 배우기 →</Link></div>
   <div className={styles.book} aria-hidden="true"><span>역사를 읽는 시간</span><strong>조선<br />배움록</strong><small>朝鮮 學習錄</small></div>
  </section>
  <section className={styles.learning}><p className={styles.eyebrow}>나에게 맞는 배움</p><h2>궁금함에서 이해까지, 세 가지 방법</h2><div className={styles.cards}>{studyData.map(item => <StudyCard key={item.id} item={item} />)}</div><Link href="/study">학습실로 이동하기 →</Link></section>
  <section className={styles.extra}><div><p className={styles.eyebrow}>잠깐의 쉼</p><h2>공부를 시작하기 전, 하늘 관측소</h2></div><Link href="/weather">오늘의 하늘 살피기 →</Link></section>
 </main>
)
export default Home
