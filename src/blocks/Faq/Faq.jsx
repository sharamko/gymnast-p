'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

import styles from './Faq.module.scss';

const Faq = ({ data }) => {
  const [visibleCount, setVisibleCount] = useState(6);
  const isAllVisible = visibleCount >= data?.tabs?.length;

  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className={styles.faq}>
      <div className="container">
        <h2
          dangerouslySetInnerHTML={{ __html: data?.title }}
          className={styles.faq__title}
        />
        <div className={styles.faq__box}>
          {data?.tabs?.slice(0, visibleCount).map((item, id) => (
            <div key={id} className="ac">
              <h3 className="ac-header">
                <button
                  className={`ac-trigger ${openIndex === id ? 'active' : ''}`}
                  onClick={() => toggleItem(id)}
                >
                  {item?.title}
                </button>
              </h3>
              <motion.div
                className="ac-panel"
                initial={false}
                animate={{
                  height: openIndex === id ? 'auto' : 0,
                  opacity: openIndex === id ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                style={{ overflow: 'hidden' }}
              >
                <p dangerouslySetInnerHTML={{ __html: item?.text }} />
              </motion.div>
            </div>
          ))}
        </div>
        {!isAllVisible && (
          <button
            className={styles.faq__button}
            onClick={() => setVisibleCount(data?.tabs?.length)}
          >
            Show All Questions
          </button>
        )}
        <div
          dangerouslySetInnerHTML={{ __html: data?.seotext }}
          className={styles.faq__seo}
        />
      </div>
    </section>
  );
};

export default Faq;
