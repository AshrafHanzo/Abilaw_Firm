import { motion } from 'framer-motion';
import { FaGavel, FaTrophy, FaBalanceScale, FaFileAlt, FaCheckCircle, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';
import './LegalPrecedence.css';

const LegalPrecedence = () => {
    const precedentCases = [
        {
            year: '2024',
            category: 'Property Law',
            icon: <FaBalanceScale />,
            title: 'Landmark Settlement Deed Registration Case',
            court: 'Madras High Court',
            summary: 'Successfully challenged wrongful refusal of registration department citing temple property without proper NOC from HR&CE.',
            outcome: 'Won through writ petition with swift direction',
            impact: 'Set precedent for similar cases across Tamil Nadu',
            duration: 'Quick Resolution'
        },
        {
            year: '2023',
            category: 'Family Law',
            icon: <FaGavel />,
            title: 'Complex Divorce & Maintenance Case',
            court: 'Family Court, Chennai',
            summary: 'Represented client in a complex divorce case involving maintenance disputes spanning 10 years.',
            outcome: 'Secured favorable maintenance for client and child',
            impact: 'Ensured financial security for the family',
            duration: '8 Months'
        },
        {
            year: '2023',
            category: 'Civil Appeal',
            icon: <FaTrophy />,
            title: 'Long-Standing Civil Appeal Resolution',
            court: 'High Court Appellate Division',
            summary: 'Took over a 15-year-old civil appeal case and resolved it through strategic legal maneuvering.',
            outcome: 'Complete resolution in favor of client',
            impact: 'Demonstrated expertise in reviving old cases',
            duration: '3 Months'
        }
    ];

    const achievements = [
        { number: '500+', label: 'Cases Resolved' },
        { number: '98%', label: 'Success Rate' },
        { number: '15+', label: 'Years Experience' },
        { number: '50+', label: 'Landmark Judgments' },
    ];

    return (
        <div className="legal-precedence-page">
            <section className="precedence-hero">
                <div className="container">
                    <motion.div
                        className="precedence-hero-content"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1><span className="highlight">Legal Precedence</span> & Success Stories</h1>
                        <p>A track record of excellence in delivering justice</p>
                    </motion.div>
                </div>
            </section>

            <section className="achievements-section">
                <div className="container">
                    <div className="achievements-grid">
                        {achievements.map((achievement, index) => (
                            <motion.div
                                key={index}
                                className="achievement-card"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ scale: 1.05, y: -10 }}
                            >
                                <h3>{achievement.number}</h3>
                                <p>{achievement.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="cases-section section">
                <div className="container">
                    <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="section-title">Notable Cases</h2>
                        <p className="section-subtitle">Landmark cases demonstrating our commitment to justice</p>
                    </motion.div>

                    <div className="cases-timeline">
                        {precedentCases.map((caseItem, index) => (
                            <motion.div key={index} className="case-item" initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                                <div className="case-year"><span>{caseItem.year}</span></div>
                                <motion.div className="case-card" whileHover={{ y: -10, scale: 1.02 }}>
                                    <div className="case-icon">{caseItem.icon}</div>
                                    <div className="case-category">{caseItem.category}</div>
                                    <h3>{caseItem.title}</h3>
                                    <div className="case-meta">
                                        <div className="meta-item"><FaMapMarkerAlt /><span>{caseItem.court}</span></div>
                                        <div className="meta-item"><FaCalendar /><span>{caseItem.duration}</span></div>
                                    </div>
                                    <p className="case-summary">{caseItem.summary}</p>
                                    <div className="case-outcome">
                                        <div className="outcome-badge"><FaCheckCircle /><span>Outcome</span></div>
                                        <p>{caseItem.outcome}</p>
                                    </div>
                                    <div className="case-impact"><strong>Impact:</strong> {caseItem.impact}</div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LegalPrecedence;
