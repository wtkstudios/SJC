import Link from 'next/link';
import styles from './MobileFooter.module.css';

export default function MobileFooter() {
    return (
        <div className={`glass-panel ${styles.mobileFooter}`}>
            <Link href="tel:+1234567890" className={styles.footerBtn}>
                <span>Call Now</span>
            </Link>
            <div className={styles.divider}></div>
            <Link href="https://wa.me/1234567890" className={styles.footerBtn}>
                <span>WhatsApp</span>
            </Link>
            <div className={styles.divider}></div>
            <Link href="#booking" className={`${styles.footerBtn} ${styles.bookBtn}`}>
                <span>Book Service</span>
            </Link>
        </div>
    );
}
