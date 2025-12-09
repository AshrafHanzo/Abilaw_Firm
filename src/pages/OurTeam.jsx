import { motion } from 'framer-motion';
import { FaLinkedinIn, FaEnvelope, FaPhone, FaAward, FaGraduationCap, FaBalanceScale } from 'react-icons/fa';
import './OurTeam.css';

const OurTeam = () => {
    const teamMembers = [
        {
            name: 'Abirami Radhakrishnan',
            role: 'Senior Partner & Founder',
            specialization: 'Property Law, Civil Litigation',
            education: 'B.A., LL.B., LL.M.',
            experience: '15+ Years',
            description: 'Leading expert in property disputes and civil litigation with a track record of 500+ successful cases.',
            achievements: ['98% success rate', 'Resolved 15-year appeal', 'Legal expert in TN']
        },
        {
            name: 'Senior Associate',
            role: 'Partner - Corporate Law',
            specialization: 'Corporate Law, Tax',
            education: 'B.Com., LL.B., CS',
            experience: '12+ Years',
            description: 'Specialist in corporate compliance and tax law with extensive experience in business legal matters.',
            achievements: ['200+ corporate cases', 'GST expert', 'Compliance specialist']
        },
        {
            name: 'Legal Associate',
            role: 'Associate - Family Law',
            specialization: 'Family Law, Succession',
            education: 'B.A., LL.B.',
            experience: '8+ Years',
            description: 'Compassionate legal expert specializing in family matters and succession planning.',
            achievements: ['150+ family cases', 'Divorce expert', 'Estate planning']
        }
    ];

    return (
        <div className="team-page">
            <section className="team-hero">
                <div className="container">
                    <motion.div className="team-hero-content" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}>
                        <h1>Meet Our <span className="highlight">Expert Team</span></h1>
                        <p>Dedicated legal professionals committed to your success</p>
                    </motion.div>
                </div>
            </section>

            <section className="team-members-section section">
                <div className="container">
                    <div className="team-grid">
                        {teamMembers.map((member, index) => (
                            <motion.div key={index} className="team-member-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} whileHover={{ y: -10 }}>
                                <div className="member-avatar">
                                    <div className="avatar-initials">{member.name.split(' ').map(n => n[0]).join('')}</div>
                                </div>
                                <div className="member-info">
                                    <h3>{member.name}</h3>
                                    <div className="member-role">{member.role}</div>
                                    <div className="member-specialization"><FaBalanceScale /><span>{member.specialization}</span></div>
                                    <div className="member-credentials">
                                        <div className="credential"><FaGraduationCap /><span>{member.education}</span></div>
                                        <div className="credential"><FaAward /><span>{member.experience}</span></div>
                                    </div>
                                    <p className="member-description">{member.description}</p>
                                    <div className="member-contact">
                                        <a href="tel:+918124035811" className="contact-icon"><FaPhone /></a>
                                        <a href="mailto:abirami@abirlawfirm.in" className="contact-icon"><FaEnvelope /></a>
                                        <a href="#" className="contact-icon"><FaLinkedinIn /></a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default OurTeam;
