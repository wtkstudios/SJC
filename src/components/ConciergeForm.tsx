"use client";

import { useState, useEffect } from 'react';
import styles from './ConciergeForm.module.css';

export default function ConciergeForm() {
    const [activeTab, setActiveTab] = useState<'status' | 'booking'>('status');
    const [step, setStep] = useState(1);

    useEffect(() => {
        // Check initial hash on load
        if (window.location.hash === '#booking') {
            setActiveTab('booking');
        }

        // Listen for hash changes if user clicks the nav link while already on the page
        const handleHashChange = () => {
            if (window.location.hash === '#booking') {
                setActiveTab('booking');
            }
        };

        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    return (
        <section id="concierge" className={`section-padding ${styles.section}`}>
            <div className={`container ${styles.container}`}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Concierge Services</h2>
                    <p className={styles.subtitle}>
                        Experience definitive care. Check your vehicle's status instantly or book a consultation with our Jaguar Master Technicians.
                    </p>
                </div>

                <div className={styles.formWrapper}>
                    <div className={styles.tabs}>
                        <button
                            className={`${styles.tab} ${activeTab === 'status' ? styles.activeTab : ''}`}
                            onClick={() => setActiveTab('status')}
                        >
                            Vehicle Status Check
                        </button>
                        <button
                            className={`${styles.tab} ${activeTab === 'booking' ? styles.activeTab : ''}`}
                            onClick={() => setActiveTab('booking')}
                        >
                            Specialist Booking
                        </button>
                    </div>

                    <div className={styles.formContent}>
                        {activeTab === 'status' ? (
                            <div className={styles.statusForm}>
                                <h3 className={styles.formTitle}>Instant Registration Lookup</h3>
                                <p className={styles.formDesc}>Enter your registration to verify MOT and service history instantly.</p>
                                <div className={styles.inputGroup}>
                                    <label htmlFor="reg" className={styles.label}>Vehicle Registration</label>
                                    <input type="text" id="reg" placeholder="e.g. SJC 1" className={styles.numberPlate} />
                                </div>
                                <button className={`btn-primary ${styles.submitBtn}`}>Check Status</button>
                            </div>
                        ) : (
                            <div className={styles.bookingForm}>
                                <h3 className={styles.formTitle}>Book a Specialist</h3>
                                <p className={styles.formDesc}>Step {step} of 3</p>

                                {step === 1 && (
                                    <div className={styles.stepContent}>
                                        <div className={styles.inputGroup}>
                                            <label htmlFor="model" className={styles.label}>Jaguar Model</label>
                                            <select id="model" className={styles.select}>
                                                <option value="">Select Model</option>
                                                <option value="e-type">E-Type</option>
                                                <option value="f-type">F-Type</option>
                                                <option value="xj">XJ / XJR</option>
                                                <option value="xk">XK / XKR</option>
                                                <option value="other">Other Heritage/Modern</option>
                                            </select>
                                        </div>
                                        <div className={styles.inputGroup}>
                                            <label htmlFor="year" className={styles.label}>Year of Manufacture</label>
                                            <input type="text" id="year" placeholder="YYYY" className={styles.input} />
                                        </div>
                                        <div className={styles.btnRow}>
                                            <button onClick={() => setStep(2)} className={`btn-primary ${styles.nextBtn}`}>Next Step</button>
                                        </div>
                                    </div>
                                )}

                                {step === 2 && (
                                    <div className={styles.stepContent}>
                                        <div className={styles.inputGroup}>
                                            <label htmlFor="serviceType" className={styles.label}>Service Required</label>
                                            <select id="serviceType" className={styles.select}>
                                                <option value="">Select Service Type</option>
                                                <option value="mot">MOT Booking</option>
                                                <option value="full-service">Full Service</option>
                                                <option value="diagnostics">Diagnostics / Fault Finding</option>
                                                <option value="restoration">Classic Restoration Inquiry</option>
                                                <option value="other">Other Concern</option>
                                            </select>
                                        </div>
                                        <div className={styles.inputGroup}>
                                            <label htmlFor="concern" className={styles.label}>Specific Details</label>
                                            <textarea id="concern" rows={4} placeholder="Please provide any additional details..." className={styles.textarea}></textarea>
                                        </div>
                                        <div className={styles.btnRow}>
                                            <button onClick={() => setStep(1)} className={`btn-outline ${styles.backBtn}`}>Back</button>
                                            <button onClick={() => setStep(3)} className={`btn-primary ${styles.nextBtn}`}>Next Step</button>
                                        </div>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div className={styles.stepContent}>
                                        <div className={styles.inputGroup}>
                                            <label htmlFor="name" className={styles.label}>Full Name</label>
                                            <input type="text" id="name" placeholder="E.g. James Bond" className={styles.input} />
                                        </div>
                                        <div className={styles.inputGroup}>
                                            <label htmlFor="contact" className={styles.label}>Phone or Email</label>
                                            <input type="text" id="contact" placeholder="Preferred contact method" className={styles.input} />
                                        </div>
                                        <div className={styles.btnRow}>
                                            <button onClick={() => setStep(2)} className={`btn-outline ${styles.backBtn}`}>Back</button>
                                            <button className={`btn-primary ${styles.nextBtn}`}>Confirm Request</button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
