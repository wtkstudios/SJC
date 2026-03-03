import Image from 'next/image';
import styles from './AboutUs.module.css';

export default function AboutUs() {
    return (
        <section id="about" className={`section-padding ${styles.section}`}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <p className={styles.eyebrow}>Our Heritage</p>
                    <h2 className={styles.title}>Independent Jaguar Specialists</h2>
                    <div className={styles.divider}></div>
                    <p className={styles.text}>
                        Founded in 1999 by Supreme Master Technician Ray Brown, Surrey Jaguar Centre represents the absolute pinnacle of specialized care. From heritage restorations to modern diagnostics, no Jaguar is too big or small for our fully equipped Redhill workshop.
                    </p>
                    <p className={styles.text}>
                        We take phenomenal pride in our workmanship. All our technicians are esteemed members of MIMI, ensuring meticulous attention to detail. Supported by Donna Brown handling accounts, we offer a truly personal, concierge-level experience for discerning owners worldwide.
                    </p>
                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>70+</span>
                            <span className={styles.statLabel}>Years Combined Exp</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>18k</span>
                            <span className={styles.statLabel}>Happy Customers</span>
                        </div>
                    </div>
                </div>

                <div className={styles.gallery}>
                    <div className={styles.imageLarge}>
                        <Image
                            src="/images/sjc.png"
                            alt="Surrey Jaguar Centre Workshop"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className={styles.image}
                        />
                        <div className={styles.overlay}></div>
                    </div>
                    <div className={styles.imageSmall}>
                        <Image
                            src="/images/surrey.png"
                            alt="City of Surrey"
                            fill
                            sizes="(max-width: 768px) 100vw, 30vw"
                            className={styles.image}
                        />
                        <div className={styles.goldBorder}></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
