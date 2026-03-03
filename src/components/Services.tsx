import Image from 'next/image';
import Link from 'next/link';
import styles from './Services.module.css';

const services = [
    {
        id: 'classic-restoration',
        title: 'Full Service (Pre-1995)',
        description: 'Bespoke classic car care. From E-Types to heritage XJs, we supply genuine Jaguar patent parts for our worldwide customer base.',
        image: '/images/Jaguar.jpg',
    },
    {
        id: 'performance-tuning',
        title: 'Full Service (Modern)',
        description: 'Specialist independent care for modern Jaguars. Enjoy our complimentary courtesy cars while our Master Technicians optimize your vehicle.',
        image: '/images/Jag.jpg',
    },
    {
        id: 'advanced-diagnostics',
        title: 'Specialist Operations',
        description: 'Main-dealer diagnostics via Auto Logic Systems, ECU software updates, and precise Air-Con re-gas services for a flawless drive.',
        image: '/images/leather.jpg',
    }
];

export default function Services() {
    return (
        <section id="services" className={`section-padding ${styles.section}`}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Jaguar Maintenance & Servicing</h2>
                    <p className={styles.subtitle}>Uncompromising independent standards for both classic heritage and modern precision.</p>
                </div>

                <div className={styles.grid}>
                    {services.map((service) => (
                        <div key={service.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className={styles.image}
                                />
                                <div className={styles.overlay}></div>
                            </div>
                            <div className={styles.content}>
                                <h3 className={styles.cardTitle}>{service.title}</h3>
                                <p className={styles.cardDesc}>{service.description}</p>
                                <Link href="#booking" className={styles.link}>
                                    Enquire Now <span className={styles.arrow}>→</span>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
