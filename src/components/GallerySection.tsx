import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import './GallerySection.css';

export function GallerySection() {
  const { content } = useLanguage();
  const { gallery, brand } = content;

  return (
    <section className="gallery" data-section="Gallery Section">
      <div className="gallery__container">
        <div className="gallery__heading">
          <h2 className="gallery__logo-wrap">
            <img src={brand.logoFull} alt={gallery.title} className="gallery__logo-img" />
          </h2>
          <p className="section-subtitle gallery__subtitle">{gallery.subtitle}</p>
        </div>

        <div className="gallery__images">
          {/* Row 1 */}
          <div className="gallery__row gallery__row--1">
            <motion.div
              className="gallery__photo gallery__photo--5"
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={gallery.images.img5.src}
                alt={gallery.images.img5.alt}
                width={400}
                height={330}
              />
            </motion.div>
          </div>

          {/* Row 2 */}
          <div className="gallery__row gallery__row--2">
            <motion.div
              className="gallery__photo gallery__photo--3"
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={gallery.images.img3.src}
                alt={gallery.images.img3.alt}
                width={228}
                height={292}
              />
            </motion.div>

            <motion.div
              className="gallery__photo gallery__photo--4"
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={gallery.images.img4.src}
                alt={gallery.images.img4.alt}
                width={396}
                height={448}
              />
            </motion.div>
          </div>

          {/* Row 3 */}
          <div className="gallery__row gallery__row--3">
            <motion.div
              className="gallery__photo gallery__photo--1"
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={gallery.images.img1.src}
                alt={gallery.images.img1.alt}
                width={269}
                height={175}
              />
            </motion.div>

            <motion.div
              className="gallery__photo gallery__photo--2"
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={gallery.images.img2.src}
                alt={gallery.images.img2.alt}
                width={373}
                height={243}
              />
            </motion.div>
          </div>

          {/* Row 4 — Wide Hero Prototype */}
          <motion.div
            className="gallery__wide"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={gallery.images.heroWide.src}
              alt={gallery.images.heroWide.alt}
              width={1200}
              height={779}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
