import Link from "next/link";
import styles from "./Header.module.scss";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link
          href="/"
          className={styles.logo}
        >
          조선, 배움
        </Link>

        <nav className={styles.nav}>
          <Link href="/">
            홈
          </Link>

          <Link href="/study">
            조선 배움터
          </Link>

          <Link href="/weather">
            하늘 관측소
          </Link>

          <Link href="/signup">
               학적 등록
          </Link>

          <Link href="/login">
               서당 입장
          </Link>          

          <Link href="/chat">
              사랑방 담소
          </Link>       
        </nav>
      </div>
    </header>
  );
};

export default Header;

