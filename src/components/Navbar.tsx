import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    <span className={styles.logotext}>Surrey Jaguar Centre</span>
                </Link>

                <div className={styles.links}>
                    <Link href="#services" className={styles.link}>Services</Link>
                    <Link href="#about" className={styles.link}>About</Link>
                    <Link href="#concierge" className={styles.link}>Concierge</Link>
                    <Link href="https://www.facebook.com/Surreyjag/#" target="_blank" rel="noopener noreferrer" className={styles.link}>Facebook</Link>
                </div>

                <div className={styles.cta}>
                    <Link href="#booking" className="btn-outline">Book Service</Link>
                </div>
            </div>
        </nav>
    );
}
