import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiPhone } from 'react-icons/fi';
import { FaWhatsapp, FaBalanceScale, FaGavel, FaHandshake, FaUserTie, FaBuilding, FaFileContract } from 'react-icons/fa';
import './Home.css';

const Home = () => {
    const stats = [
        { number: '500+', label: 'Cases Won' },
        { number: '15+', label: 'Years Experience' },
        { number: '98%', label: 'Success Rate' },
        { number: '1000+', label: 'Happy Clients' },
    ];

    const services = [
        {
            icon: <FaBuilding />,
            title: 'Property Management',
            description: 'Expert handling of property disputes, documentation, and transactions',
            features: ['Property Purchase & Sale', 'Document Verification', 'Dispute Resolution']
        },
        {
            icon: <FaGavel />,
            title: 'Litigation Services',
            description: 'Comprehensive legal representation in civil and criminal matters',
            features: ['Civil & Criminal Cases', 'Arbitration', 'Consumer Protection']
        },
        {
            icon: <FaHandshake />,
            title: 'Family Law',
            description: 'Sensitive handling of family and succession matters',
            features: ['Divorce & Custody', 'Succession Certificates', 'Property Partition']
        },
        {
            icon: <FaFileContract />,
            title: 'Corporate Services',
            description: 'Complete business and corporate legal solutions',
            features: ['Company Formation', 'Contract Drafting', 'IP Protection']
        },
        {
            icon: <FaBalanceScale />,
            title: 'Estate Planning',
            description: 'Professional will drafting and estate management services',
            features: ['Will Drafting', 'Estate Planning', 'Trust Formation']
        },
        {
            icon: <FaUserTie />,
            title: 'Tax & Compliance',
            description: 'Expert guidance on taxation and legal compliance',
            features: ['GST Compliance', 'Tax Disputes', 'Financial Matters']
        },
    ];

    const process = [
        {
            step: '01',
            title: 'Initial Discussion',
            description: 'Quick discussion to understand your legal issues & collect documents, if required'
        },
        {
            step: '02',
            title: 'Paid Consultation',
            description: '₹2000 - Detailed discussion via video call to provide legal advice and best opinion'
        },
        {
            step: '03',
            title: 'Tailored Quote',
            description: 'Receive a customized quote for your specific legal needs'
        }
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-overlay" />
                <div className="container">
                    <div className="hero-content">
                        <motion.div
                            className="hero-text"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2, duration: 0.8 }}
                            >
                                Your <span className="highlight">Legal Victory</span> is Our Mission
                            </motion.h1>
                            <motion.p
                                className="hero-subtitle"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4, duration: 0.8 }}
                            >
                                We fight tirelessly for your success with dedication, expertise, and unwavering commitment
                            </motion.p>
                            <motion.div
                                className="hero-buttons"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6, duration: 0.8 }}
                            >
                                <Link to="/contact" className="btn-primary">
                                    Get Started <FiArrowRight />
                                </Link>
                                <a href="tel:+918124035811" className="btn-secondary">
                                    <FiPhone /> Call Now
                                </a>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>

                {/* Floating Elements */}
                <motion.div
                    className="floating-element element-1"
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 5, 0]
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    <FaBalanceScale />
                </motion.div>
                <motion.div
                    className="floating-element element-2"
                    animate={{
                        y: [0, -30, 0],
                        rotate: [0, -5, 0]
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    <FaGavel />
                </motion.div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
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

            {/* Services Section */}
            <section className="services-section section">
                <div className="container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="section-title">Our Services</h2>
                        <p className="section-subtitle">
                            Comprehensive legal solutions tailored to your needs
                        </p>
                    </motion.div>

                    <div className="services-grid">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                className="service-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ y: -10 }}
                            >
                                <div className="service-icon">{service.icon}</div>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                                <ul className="service-features">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx}>
                                            <FiCheck /> {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Link to="/services" className="service-link">
                                    Learn More <FiArrowRight />
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="process-section section">
                <div className="container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="section-title">Our Process</h2>
                        <p className="section-subtitle">
                            Simplifying legal matters with a clear step-by-step approach
                        </p>
                    </motion.div>

                    <div className="process-grid">
                        {process.map((item, index) => (
                            <motion.div
                                key={index}
                                className="process-card"
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                            >
                                <div className="process-step">{item.step}</div>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                {index < process.length - 1 && (
                                    <motion.div
                                        className="process-arrow"
                                        animate={{ x: [0, 10, 0] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        <FiArrowRight />
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <motion.div
                        className="cta-content"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>Ready to Protect Your Rights?</h2>
                        <p>Contact us today for a consultation with our expert legal team</p>
                        <div className="cta-buttons">
                            <Link to="/contact" className="btn-primary">
                                Schedule Consultation
                            </Link>
                            <a
                                href="https://api.whatsapp.com/send?phone=+918124035811"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-whatsapp"
                            >
                                <FaWhatsapp /> WhatsApp Us
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
