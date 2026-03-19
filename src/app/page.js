import styles from "@/scss/home.module.scss";
import Link from "next/link";

export default function Home() {
  const cafeName = "Purple Blossom Coffee Shop";

  return (
    <main className={styles.home}>
      <div className={styles.headingContainer}>
        <h1 className={styles.heading}>Welcome to {cafeName}</h1>
        <Link href="/menu" className={styles.menuLink}>
          Menu
        </Link>
      </div>
    </main>
  );
}
