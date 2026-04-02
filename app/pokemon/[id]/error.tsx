'use client';

import Link from 'next/link';
import styles from './error.module.css';

export default function Error() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Pokemon not found</h1>
      <p className={styles.description}>Algum erro ocorreu!.</p>
      <Link href="/" className={styles.link}>Home</Link>
    </div>
  );
}