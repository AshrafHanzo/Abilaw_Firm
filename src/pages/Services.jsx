import { motion } from 'framer-motion';
import { FaBuilding, FaGavel, FaHandshake, FaFileContract, FaBalanceScale, FaUserTie, FaHome, FaFileAlt, FaUsers, FaLandmark } from 'react-icons/fa';
import { FiCheck } from 'react-icons/fi';
import './Services.css';

const Services = () => {
    const serviceCategories = [
        {
            icon: <FaBuilding />,
            title: 'PROPERTY MANAGEMENT AND DISPUTES',
            description: 'Comprehensive property legal services for all your real estate needs',
            services: [
                {
                    name: 'Property Purchase and Sale',
                    description: 'Expert assistance in property transactions and documentation'
                },
                {
                    name: 'Property Document Verification',
                    description: 'Thorough verification of property documents for authenticity'
                },
                {
                    name: 'Obtaining Property Documents',
                    description: 'Help in securing all necessary property-related documents'
                },
                {
                    name: 'Landlord-Tenant Dispute Resolution',
                    description: 'Professional mediation and resolution of rental disputes'
                },
                {
                    name: 'Property Disputes Resolution',
                    description: 'Expert handling of all types of property-related conflicts'
                },
                {
                    name: 'Land and Property Development Issues',
                    description: 'Legal guidance for property development projects'
                }
            ]
        },
        {
            icon: <FaGavel />,
            title: 'LITIGATION AND DISPUTE RESOLUTION',
            description: 'Expert representation in all types of legal disputes',
            services: [
                {
                    name: 'Representation in Civil and Criminal Cases',
                    description: 'Comprehensive legal representation in court proceedings'
                },
                {
                    name: 'Arbitration and Mediation Services',
                    description: 'Alternative dispute resolution for faster settlements'
                },
                {
                    name: 'Consumer Protection and Disputes',
                    description: 'Protecting consumer rights and resolving complaints'
                },
                {
                    name: 'Resolution of Commercial Disputes',
                    description: 'Expert handling of business-related legal conflicts'
                },
                {
                    name: 'Landlord Tenant Dispute',
                    description: 'Specialized services for rental agreement disputes'
                }
            ]
        },
        {
            icon: <FaHandshake />,
            title: 'FAMILY AND SUCCESSION MATTERS',
            description: 'Sensitive and professional handling of family legal issues',
            services: [
                {
                    name: 'Succession Certificates and Legal Heirship',
                    description: 'Obtaining legal documents for inheritance matters'
                },
                {
                    name: 'Divorce and Child Custody Matters',
                    description: 'Compassionate representation in family separation cases'
                },
                {
                    name: 'NRI Marriage Registration',
                    description: 'Specialized services for NRI marriage documentation'
                },
                {
                    name: 'Adoption Procedures',
                    description: 'Complete legal support for adoption processes'
                },
                {
                    name: 'Partition and Settlement of Family Property',
                    description: 'Fair division and settlement of family assets'
                }
            ]
        },
        {
            icon: <FaUserTie />,
            title: 'FINANCIAL, TAXATION AND COMPLIANCE',
            description: 'Expert guidance on financial and tax-related legal matters',
            services: [
                {
                    name: 'Handling Financial Disputes',
                    description: 'Resolution of disputes with banks and financial institutions'
                },
                {
                    name: 'Guidance on Compliance with Indian Tax Laws',
                    description: 'Expert advice on tax compliance and regulations'
                },
                {
                    name: 'Compliance with GST and Other Tax Laws',
                    description: 'Ensuring compliance with GST and taxation requirements'
                },
                {
                    name: 'Representation in Tax Disputes',
                    description: 'Professional representation in tax-related legal matters'
                }
            ]
        },
        {
            icon: <FaBalanceScale />,
            title: 'ESTATE PLANNING AND WILL DRAFTING',
            description: 'Secure your legacy with professional estate planning services',
            services: [
                {
                    name: 'Drafting and Execution of Wills',
                    description: 'Professional will preparation and legal execution'
                },
                {
                    name: 'Estate Planning and Management',
                    description: 'Comprehensive planning for asset distribution'
                },
                {
                    name: 'Trust Formation and Administration',
                    description: 'Setting up and managing trusts for asset protection'
                }
            ]
        },
        {
            icon: <FaFileContract />,
            title: 'BUSINESS AND CORPORATE SERVICES',
            description: 'Complete corporate legal solutions for your business',
            services: [
                {
                    name: 'Company Formation and Registration',
                    description: 'End-to-end support for business incorporation'
                },
                {
                    name: 'Compliance with Indian Corporate Laws',
                    description: 'Ensuring compliance with all corporate regulations'
                },
                {
                    name: 'Drafting and Reviewing Contracts',
                    description: 'Professional contract preparation and review services'
                },
                {
                    name: 'Intellectual Property Rights Protection',
                    description: 'Protecting your intellectual property and trademarks'
                }
            ]
        }
    ];

    return (
        <div className="services-page">
            {/* Hero Section */}
            <section className="services-hero">
                <div className="hero-overlay" />
                <div className="container">
                    <motion.div
                        className="services-hero-content"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1>Our <span className="highlight">Legal Services</span></h1>
                        <p>Comprehensive legal solutions tailored to your unique needs</p>
                    </motion.div>
                </div>
            </section>

            {/* Services Section */}
            <section className="services-content section">
                <div className="container">
                    {serviceCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            className="service-category"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                        >
                            <div className="category-header">
                                <div className="category-icon">{category.icon}</div>
                                <div className="category-info">
                                    <h2>{category.title}</h2>
                                    <p>{category.description}</p>
                                </div>
                            </div>

                            <div className="category-services">
                                {category.services.map((service, idx) => (
                                    <motion.div
                                        key={idx}
                                        className="service-item"
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.05, duration: 0.4 }}
                                        whileHover={{ x: 10 }}
                                    >
                                        <div className="service-item-icon">
                                            <FiCheck />
                                        </div>
                                        <div className="service-item-content">
                                            <h3>{service.name}</h3>
                                            <p>{service.description}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="why-choose section">
                <div className="container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="section-title">Why Choose ABI Law Firm?</h2>
                        <p className="section-subtitle">
                            Your trusted legal partner in Chennai
                        </p>
                    </motion.div>

                    <div className="why-grid">
                        {[
                            {
                                icon: <FaLandmark />,
                                title: 'Expert Legal Team',
                                description: 'Experienced lawyers dedicated to your success'
                            },
                            {
                                icon: <FaUsers />,
                                title: 'Personalized Service',
                                description: 'Tailored legal solutions for your unique needs'
                            },
                            {
                                icon: <FaBalanceScale />,
                                title: 'High Success Rate',
                                description: '98% success rate in resolved cases'
                            },
                            {
                                icon: <FaHandshake />,
                                title: 'Client Focused',
                                description: 'Your satisfaction is our priority'
                            }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                className="why-card"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ y: -10, scale: 1.05 }}
                            >
                                <div className="why-icon">{item.icon}</div>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
