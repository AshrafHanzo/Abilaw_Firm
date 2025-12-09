import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({
            name: '',
            email: '',
            phone: '',
            subject: '',
            message: ''
        });
    };

    const contactInfo = [
        {
            icon: <FiMapPin />,
            title: 'Visit Us',
            details: [
                '105/51 RAHMAT MANZIL, 1ST FLOOR',
                'ARMENIAN STREET, GEORGE TOWN',
                'CHENNAI, TAMIL NADU 600001',
                'Opposite to Madras High Court'
            ]
        },
        {
            icon: <FiPhone />,
            title: 'Call Us',
            details: ['+91 8124035811'],
            link: 'tel:+918124035811'
        },
        {
            icon: <FiMail />,
            title: 'Email Us',
            details: ['abirami@abirlawfirm.in'],
            link: 'mailto:abirami@abirlawfirm.in'
        },
        {
            icon: <FiClock />,
            title: 'Working Hours',
            details: [
                'Monday - Friday: 9:00 AM - 6:00 PM',
                'Saturday: 9:00 AM - 2:00 PM',
                'Sunday: Closed'
            ]
        }
    ];

    const consultationSteps = [
        {
            step: '01',
            title: 'Initial Discussion',
            description: 'Quick discussion to understand your legal issues & collect documents'
        },
        {
            step: '02',
            title: 'Paid Consultation',
            price: '₹2000',
            description: 'Detailed discussion via video call to provide legal advice and best opinion'
        },
        {
            step: '03',
            title: 'Tailored Quote',
            description: 'Receive a customized quote for your specific legal needs'
        }
    ];

    return (
        <div className="contact-page">
            {/* Hero Section */}
            <section className="contact-hero">
                <div className="hero-overlay" />
                <div className="container">
                    <motion.div
                        className="contact-hero-content"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1>Get in <span className="highlight">Touch</span></h1>
                        <p>We're here to help with your legal matters</p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Info Section */}
            <section className="contact-info-section section">
                <div className="container">
                    <div className="contact-info-grid">
                        {contactInfo.map((info, index) => (
                            <motion.div
                                key={index}
                                className="contact-info-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ y: -10 }}
                            >
                                <div className="info-icon">{info.icon}</div>
                                <h3>{info.title}</h3>
                                {info.link ? (
                                    <a href={info.link} className="info-link">
                                        {info.details.map((detail, idx) => (
                                            <p key={idx}>{detail}</p>
                                        ))}
                                    </a>
                                ) : (
                                    info.details.map((detail, idx) => (
                                        <p key={idx}>{detail}</p>
                                    ))
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Consultation Process */}
            <section className="consultation-section section">
                <div className="container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="section-title">Consultation Process</h2>
                        <p className="section-subtitle">
                            Simplifying legal matters with a clear step-by-step approach
                        </p>
                    </motion.div>

                    <div className="consultation-steps">
                        {consultationSteps.map((item, index) => (
                            <motion.div
                                key={index}
                                className="consultation-card"
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                            >
                                <div className="step-number">{item.step}</div>
                                <h3>{item.title}</h3>
                                {item.price && <div className="step-price">{item.price}</div>}
                                <p>{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="contact-form-section section">
                <div className="container">
                    <div className="contact-form-wrapper">
                        <motion.div
                            className="form-content"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2>Send Us a Message</h2>
                            <p>Fill out the form below and we'll get back to you within 24 hours</p>

                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Your Name *"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Your Email *"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="Phone Number *"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <input
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            placeholder="Subject *"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Your Message *"
                                        rows="6"
                                        required
                                    ></textarea>
                                </div>

                                <motion.button
                                    type="submit"
                                    className="btn-submit"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <FiSend /> Send Message
                                </motion.button>
                            </form>
                        </motion.div>

                        <motion.div
                            className="form-side"
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="quick-contact">
                                <h3>Prefer Direct Contact?</h3>
                                <p>Reach out to us directly for immediate assistance</p>

                                <motion.a
                                    href="tel:+918124035811"
                                    className="quick-btn call-btn"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <FiPhone /> Call Now
                                </motion.a>

                                <motion.a
                                    href="https://api.whatsapp.com/send?phone=+918124035811"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="quick-btn whatsapp-btn"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <FaWhatsapp /> WhatsApp Us
                                </motion.a>

                                <div className="office-image">
                                    <div className="image-placeholder">
                                        <FiMapPin />
                                        <p>Visit Our Office</p>
                                        <span>Opposite Madras High Court</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
