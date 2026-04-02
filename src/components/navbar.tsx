import styles from "./navbar.module.css";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
    return (
        <nav className={styles.menu}>
            <div className={styles.imagem}>
                <Image src='https://pngimg.com/d/pokemon_logo_PNG12.png' alt="Logo do Pokemon" width={50} height={50} />
                <h1 className={styles.title}>Pokemon API</h1>
            </div>
            <div className={styles.links}>
                <Link href="/" className={styles.link}>Home</Link>
                <Link href="/about" className={styles.link}>About</Link>
            </div>
        </nav>
    );
}