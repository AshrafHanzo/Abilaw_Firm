import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import './Testimonials.css';

const Testimonials = () => {
    const testimonials = [
        {
            name: 'Vaithiyanathan',
            case: 'Civil Appeal Case',
            image: null,
            rating: 5,
            text: 'I have been fighting a civil appeal for more than 15 years. I visited this law firm and transferred my case to them. They resolved my case in just 3 months. I am extremely grateful to Abirami Radhakrishnan and her team for their dedication, expertise, and commitment.',
            duration: '3 Months'
        },
        {
            name: 'Karthik Gunasekaran',
            case: 'Divorce & Maintenance',
            image: null,
            rating: 5,
            text: 'After 10 years of suffering, I came to know about this law firm and approached them for my divorce. My husband was unwilling to provide maintenance, but Mrs. Abirami fought hard for me. In just 8 months, they won the case, ensuring I received the support needed for myself and my child. Their expertise and friendly approach made the difference.',
            duration: '8 Months'
        },
        {
            name: 'Sivakumar Palanisamy',
            case: 'Property Registration',
            image: null,
            rating: 5,
            text: 'When the registration department wrongly refused to register my settlement deed, citing it as temple property and demanding an NOC from HR&CE, Abi Law Firm came to my aid. They filed a writ and sought direction quickly, resolving the issue. I am deeply grateful to Abirami Madam and her colleague for their outstanding service.',
            duration: 'Quick Resolution'
        }
    ];

    const stats = [
        { number: '1000+', label: 'Satisfied Clients' },
        { number: '98%', label: 'Success Rate' },
        { number: '500+', label: 'Cases Won' },
        { number: '4.9/5', label: 'Client Rating' },
    ];

    return (
        <div className="testimonials-page">
            {/* Hero Section */}
            <section className="testimonials-hero">
                <div className="hero-overlay" />
                <div className="container">
                    <motion.div
                        className="testimonials-hero-content"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1><span className="highlight">Client Success</span> Stories</h1>
                        <p>Real experiences from our satisfied clients</p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="testimonials-stats">
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="stat-card"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ scale: 1.05, y: -10 }}
                            >
                                <h3>{stat.number}</h3>
                                <p>{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="testimonials-content section">
                <div className="container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="section-title">What Our Clients Say</h2>
                        <p className="section-subtitle">
                            Read testimonials from clients who trusted us with their legal matters
                        </p>
                    </motion.div>

                    <div className="testimonials-grid">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                className="testimonial-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                                whileHover={{ y: -10 }}
                            >
                                <div className="testimonial-quote">
                                    <FaQuoteLeft />
                                </div>

                                <div className="testimonial-rating">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <FaStar key={i} />
                                    ))}
                                </div>

                                <p className="testimonial-text">{testimonial.text}</p>

                                <div className="testimonial-author">
                                    <div className="author-avatar">
                                        {testimonial.name.charAt(0)}
                                    </div>
                                    <div className="author-info">
                                        <h4>{testimonial.name}</h4>
                                        <p className="case-type">{testimonial.case}</p>
                                    </div>
                                </div>

                                <div className="testimonial-duration">
                                    <span>Resolved in: {testimonial.duration}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="testimonials-cta section">
                <div className="container">
                    <motion.div
                        className="cta-box"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>Ready to Start Your Success Story?</h2>
                        <p>Join hundreds of satisfied clients who trusted us with their legal matters</p>
                        <motion.a
                            href="/contact"
                            className="btn-primary"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Schedule Your Consultation
                        </motion.a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Testimonials;
