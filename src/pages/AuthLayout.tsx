import type { ReactNode } from 'react'
import styles from './AuthLayout.module.css'

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.root}>
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.blob1} />
        <div className={styles.blob2} />
      </div>
      <div className={styles.card}>{children}</div>
    </div>
  )
}
