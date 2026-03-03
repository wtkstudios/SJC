import styles from './Reviews.module.css';

const reviews = [
    { id: 1, name: 'Arthur Pendragon', text: 'SJC transformed my E-Type. Their attention to authentic detail is second to none in the South East.', rating: 5, date: '2 weeks ago' },
    { id: 2, name: 'James W.', text: 'Expert diagnostics on my F-Type. Main dealer couldn\'t find the fault, SJC had it sorted in a day. Real master technicians.', rating: 5, date: '1 month ago' },
    { id: 3, name: 'Eleanor R.', text: 'The concierge service is brilliant. They understand these cars are more than just transport. Exceptional customer care.', rating: 5, date: '3 months ago' },
    { id: 4, name: 'David H.', text: 'Entrusted them with a full engine rebuild on a classic XJ6. The result is flawless. A benchmark for Jaguar specialists.', rating: 5, date: '4 months ago' },
];

export default function Reviews() {
    return (
        <section id="reviews" className={`section-padding ${styles.section}`}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Client Testimonials</h2>
                    <div className={styles.ratingBadge}>
                        <span className={styles.score}>4.9</span>
                        <div className={styles.stars}>
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} className={styles.starIcon} viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            ))}
                        </div>
                        <span className={styles.source}>Google Reviews</span>
                    </div>
                </div>

                <div className={styles.sliderContainer}>
                    <div className={styles.sliderTrack}>
                        {/* Duplicate for infinite scroll effect */}
                        {[...reviews, ...reviews].map((review, i) => (
                            <div key={`${review.id}-${i}`} className={styles.card}>
                                <div className={styles.cardHeader}>
                                    <div className={styles.avatar}>{review.name.charAt(0)}</div>
                                    <div className={styles.meta}>
                                        <p className={styles.name}>{review.name}</p>
                                        <p className={styles.date}>{review.date}</p>
                                    </div>
                                </div>
                                <div className={styles.cardStars}>
                                    {[...Array(review.rating)].map((_, j) => (
                                        <svg key={j} className={styles.smallStar} viewBox="0 0 20 20" fill="currentColor">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                                <p className={styles.text}>"{review.text}"</p>
                                <div className={styles.googleIcon}>G</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
