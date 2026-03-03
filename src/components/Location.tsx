import styles from './Location.module.css';

export default function Location() {
    return (
        <section id="location" className={`section-padding ${styles.section}`}>
            <div className={`container ${styles.container}`}>
                <div className={styles.header}>
                    <p className={styles.eyebrow}>Visit Us</p>
                    <h2 className={styles.title}>Our Redhill Workshop</h2>
                    <p className={styles.subtitle}>
                        A fully equipped, state-of-the-art facility dedicated entirely to Jaguar excellence.
                    </p>
                </div>

                <div className={styles.content}>
                    <div className={styles.addressBox}>
                        <h3 className={styles.addressTitle}>Surrey Jaguar Centre</h3>
                        <p className={styles.addressText}>
                            Redhill, Surrey<br />
                            United Kingdom
                        </p>
                        <div className={styles.divider}></div>
                        <div className={styles.contactInfo}>
                            <p><strong className={styles.strong}>Phone:</strong> <a href="tel:+441234567890" className={styles.link}>01234 567 890</a></p>
                            <p><strong className={styles.strong}>Email:</strong> <a href="mailto:info@surreyjagcentre.co.uk" className={styles.link}>info@surreyjagcentre.co.uk</a></p>
                            <p><strong className={styles.strong}>Social:</strong> <a href="https://www.facebook.com/Surreyjag/#" target="_blank" rel="noopener noreferrer" className={styles.link}>Facebook</a></p>
                        </div>
                        <div className={styles.hoursInfo}>
                            <p><strong className={styles.strong}>Mon-Fri:</strong> 8:30 AM - 5:30 PM</p>
                            <p><strong className={styles.strong}>Saturday:</strong> By Appointment Only</p>
                            <p><strong className={styles.strong}>Sunday:</strong> Closed</p>
                        </div>
                    </div>

                    <div className={styles.mapWrapper}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d159048.96205869407!2d-0.34757367664673!3d51.24279769905203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4875eedc338f0dcd%3A0x6b8aaaf6ab929bb1!2sRedhill!5e0!3m2!1sen!2suk!4v1709400000000!5m2!1sen!2suk"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className={styles.map}
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
}
