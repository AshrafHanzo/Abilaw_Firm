import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp, FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'Legal Precedence', path: '/legal-precedence' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Our Team', path: '/our-team' },
        { name: 'Blog', path: '/blog' },
        { name: 'Testimonials', path: '/testimonials' },
        { name: 'Contact', path: '/contact' },
    ];

    const services = [
        'Property Management',
        'Litigation & Dispute Resolution',
        'Family & Succession Matters',
        'Estate Planning',
        'Corporate Services',
        'Tax & Compliance',
    ];

    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="container">
                    <div className="footer-grid">
                        {/* About Section */}
                        <motion.div
                            className="footer-col"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3 className="footer-title">ABI LAW FIRM</h3>
                            <p className="footer-desc">
                                Your trusted legal partner in Chennai. We provide expert legal services
                                with dedication, expertise, and commitment to ensure your legal victory.
                            </p>
                            <div className="social-links">
                                <motion.a
                                    href="#"
                                    whileHover={{ scale: 1.2, rotate: 5 }}
                                    className="social-icon"
                                >
                                    <FaFacebookF />
                                </motion.a>
                                <motion.a
                                    href="#"
                                    whileHover={{ scale: 1.2, rotate: 5 }}
                                    className="social-icon"
                                >
                                    <FaTwitter />
                                </motion.a>
                                <motion.a
                                    href="#"
                                    whileHover={{ scale: 1.2, rotate: 5 }}
                                    className="social-icon"
                                >
                                    <FaLinkedinIn />
                                </motion.a>
                                <motion.a
                                    href="#"
                                    whileHover={{ scale: 1.2, rotate: 5 }}
                                    className="social-icon"
                                >
                                    <FaInstagram />
                                </motion.a>
                            </div>
                        </motion.div>

                        {/* Quick Links */}
                        <motion.div
                            className="footer-col"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            <h3 className="footer-title">Quick Links</h3>
                            <ul className="footer-links">
                                {quickLinks.map((link, index) => (
                                    <motion.li
                                        key={link.name}
                                        whileHover={{ x: 5 }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                    >
                                        <Link to={link.path}>{link.name}</Link>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Services */}
                        <motion.div
                            className="footer-col"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <h3 className="footer-title">Our Services</h3>
                            <ul className="footer-links">
                                {services.map((service, index) => (
                                    <motion.li
                                        key={index}
                                        whileHover={{ x: 5 }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                    >
                                        <Link to="/services">{service}</Link>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Contact Info */}
                        <motion.div
                            className="footer-col"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            <h3 className="footer-title">Contact Us</h3>
                            <div className="contact-info">
                                <div className="contact-item">
                                    <FiMapPin className="contact-icon" />
                                    <p>105/51 RAHMAT MANZIL, 1ST FLOOR,<br />
                                        ARMENIAN STREET, GEORGE TOWN,<br />
                                        CHENNAI, TAMIL NADU 600001</p>
                                </div>
                                <div className="contact-item">
                                    <FiPhone className="contact-icon" />
                                    <a href="tel:+918124035811">+91 8124035811</a>
                                </div>
                                <div className="contact-item">
                                    <FiMail className="contact-icon" />
                                    <a href="mailto:abirami@abirlawfirm.in">abirami@abirlawfirm.in</a>
                                </div>
                                <motion.a
                                    href="https://api.whatsapp.com/send?phone=+918124035811"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="whatsapp-btn"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <FaWhatsapp /> WhatsApp Us
                                </motion.a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        <p>&copy; {new Date().getFullYear()} ABI LAW FIRM. All rights reserved.</p>
                        <p>Designed with excellence for legal professionals</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
