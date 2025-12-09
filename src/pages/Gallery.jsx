import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaBuilding, FaHandshake, FaAward } from 'react-icons/fa';
import './Gallery.css';

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    const galleryItems = [
        { id: 1, category: 'office', title: 'Main Office Reception', description: 'Welcoming office space', icon: <FaBuilding /> },
        { id: 2, category: 'team', title: 'Legal Team Meeting', description: 'Strategy discussion', icon: <FaHandshake /> },
        { id: 3, category: 'events', title: 'Client Event', description: 'Celebrating success', icon: <FaAward /> },
        { id: 4, category: 'office', title: 'Conference Room', description: 'Modern consultation facility', icon: <FaBuilding /> },
        { id: 5, category: 'events', title: 'Award Ceremony', description: 'Excellence recognition', icon: <FaAward /> },
        { id: 6, category: 'team', title: 'Team Collaboration', description: 'Working on legal matters', icon: <FaHandshake /> },
    ];

    return (
        <div className="gallery-page">
            <section className="gallery-hero">
                <div className="container">
                    <motion.div className="gallery-hero-content" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}>
                        <h1>Our <span className="highlight">Gallery</span></h1>
                        <p>A visual journey through our office and achievements</p>
                    </motion.div>
                </div>
            </section>

            <section className="gallery-content section">
                <div className="container">
                    <div className="gallery-grid">
                        {galleryItems.map((item, index) => (
                            <motion.div key={item.id} className="gallery-item" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} whileHover={{ y: -8 }} onClick={() => setSelectedImage(item)}>
                                <div className="gallery-item-image">
                                    <div className="image-icon">{item.icon}</div>
                                </div>
                                <div className="gallery-item-info">
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <AnimatePresence>
                {selectedImage && (
                    <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedImage(null)}>
                        <button className="lightbox-close" onClick={() => setSelectedImage(null)}><FiX /></button>
                        <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                            <div className="lightbox-image"><div className="lightbox-icon">{selectedImage.icon}</div></div>
                            <div className="lightbox-info">
                                <h2>{selectedImage.title}</h2>
                                <p>{selectedImage.description}</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Gallery;
