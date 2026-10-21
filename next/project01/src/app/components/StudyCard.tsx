import type {StudyItem} from '@/types/study'
import Link from 'next/link'

type Pro = {
    item : StudyItem
}
const StudyCard = ({item} : Pro ) => {
  return (
    <article>
      <Link href="/study">
         <span>{['하나', '둘', '셋'][item.id - 1] ?? item.id}</span>
         <h3>{item.title}</h3>
         <p>{item.description}</p>
      </Link>
    </article>
  )
}

export default StudyCard
