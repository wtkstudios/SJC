"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsDesktop(window.innerWidth >= 992);
        };
        handleResize(); // Initial check
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <section className={styles.hero}>
            <div className={styles.imageWrapper}>
                {/* Standard img tag used here as Next Image doesn't inherently support dynamic src swapping easily without unmount flashes */}
                <img
                    src={isDesktop ? "/images/Jag desttop.png" : "/images/Jaguar.jpg"}
                    alt="Classic Jaguar"
                    className={styles.bgImage}
                />
                <div className={styles.overlay}></div>
            </div>

            <div className={`container ${styles.content}`}>
                <p className={styles.eyebrow}>Surrey Jaguar Centre</p>
                <h1 className={styles.title}>
                    The Custodians of <br className={styles.brDesktop} />
                    <span className={styles.highlight}>British Engineering Excellence</span>
                </h1>
                <p className={styles.subtitle}>
                    Premium restoration, advanced performance tuning, and specialist diagnostics for heritage and modern Jaguar vehicles.
                </p>
                <div className={styles.actions}>
                    <Link href="#booking" className="btn-primary">
                        Book a Specialist
                    </Link>
                    <Link href="#services" className="btn-outline">
                        Discover Our Services
                    </Link>
                </div>
            </div>
        </section>
    );
}
