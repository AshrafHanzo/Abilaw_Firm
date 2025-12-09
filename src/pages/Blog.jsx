import { motion } from 'framer-motion';
import { FaCalendar, FaUser, FaClock, FaArrowRight, FaBookOpen } from 'react-icons/fa';
import './Blog.css';

const Blog = () => {
    const blogPosts = [
        {
            id: 1,
            title: 'Property Rights in India: A Guide',
            excerpt: 'Understanding property rights, succession laws, and asset protection.',
            category: 'Property Law',
            author: 'Abirami Radhakrishnan',
            date: 'Dec 1, 2024',
            readTime: '5 min'
        },
        {
            id: 2,
            title: 'Divorce & Custody: Key Insights',
            excerpt: 'Expert advice on divorce proceedings and child custody matters.',
            category: 'Family Law',
            author: 'Legal Associate',
            date: 'Nov 28, 2024',
            readTime: '7 min'
        },
        {
            id: 3,
            title: 'Corporate Compliance Essentials',
            excerpt: 'Staying compliant with Indian corporate laws and tax regulations.',
            category: 'Corporate Law',
            author: 'Senior Associate',
            date: 'Nov 25, 2024',
            readTime: '6 min'
        },
        {
            id: 4,
            title: 'Estate Planning for Your Legacy',
            excerpt: 'Guide to will drafting and succession planning.',
            category: 'Estate Planning',
            author: 'Abirami Radhakrishnan',
            date: 'Nov 20, 2024',
            readTime: '8 min'
        }
    ];

    return (
        <div className="blog-page">
            <section className="blog-hero">
                <div className="container">
                    <motion.div className="blog-hero-content" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}>
                        <h1>Legal <span className="highlight">Insights</span></h1>
                        <p>Expert advice and updates on Indian legal matters</p>
                    </motion.div>
                </div>
            </section>

            <section className="blog-content section">
                <div className="container">
                    <div className="blog-grid">
                        {blogPosts.map((post, index) => (
                            <motion.article key={post.id} className="blog-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} whileHover={{ y: -10 }}>
                                <div className="blog-image">
                                    <div className="blog-icon"><FaBookOpen /></div>
                                    <div className="blog-category">{post.category}</div>
                                </div>
                                <div className="blog-info">
                                    <h3>{post.title}</h3>
                                    <p>{post.excerpt}</p>
                                    <div className="blog-meta">
                                        <span><FaUser /> {post.author}</span>
                                        <span><FaCalendar /> {post.date}</span>
                                        <span><FaClock /> {post.readTime}</span>
                                    </div>
                                    <a href="#" className="read-more">Read More <FaArrowRight /></a>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Blog;
