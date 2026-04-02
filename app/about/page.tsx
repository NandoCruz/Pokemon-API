import styles from "./about.module.css";
import Link from "next/link";

export default function About() {
  return (
    <main className={styles.about}>
      <h1>Página About</h1>
      <p>Bem-vindo a sua página About!</p>
      <Link href="/">Voltar para a página inicial</Link>
    </main>
  );
}
