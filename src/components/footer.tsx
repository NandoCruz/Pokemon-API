import styles from "./footer.module.css";
import Image from "next/image";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <p>&copy; Fernando Cruz 2026</p>
            <div className={styles.imagem}>
                <Image src='https://pngimg.com/d/pokemon_logo_PNG12.png' alt="Logo do Pokemon" width={25} height={25} />
                <p>Pokémon API. Todos os direitos reservados.</p>
            </div>
        </footer>
    );
}