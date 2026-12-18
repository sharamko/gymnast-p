'use client';

import { motion, useAnimation } from 'framer-motion';
import { useEffect } from 'react';
import Image from 'next/image';
import styles from './Sponsors.module.scss';
import strapiConfig from '@/strapiConfig';

const Sponsors = ({ data }) => {
  const strapiUrl = strapiConfig.api;
  const controls = useAnimation();

  const images = data?.images || [];
  const loopCount = 4;

  const duplicated = Array.from({ length: loopCount }).flatMap(() => images);

  useEffect(() => {
    if (!duplicated.length) return;

    const scroll = async () => {
      const itemWidth = window.innerWidth < 768 ? 160 : 255;
      const totalWidth = duplicated.length * itemWidth;

      await controls.start({
        x: [0, -totalWidth / loopCount],
        transition: {
          duration: 25,
          ease: 'linear',
          repeat: Infinity,
        },
      });
    };

    scroll();
  }, [controls, duplicated]);

  return (
    <section className={styles.sponsors}>
      <div className={`container ${styles.sponsors__box}`}>
        {data?.title && (
          <h2 dangerouslySetInnerHTML={{ __html: data.title }} />
        )}

        <div className={styles.sponsors__wrap}>
          <motion.div className={styles.sponsors__track} animate={controls}>
            {duplicated.map((item, i) => {
              const url = item?.img?.url;
              if (!url) return null;

              return (
                <div key={i} className={styles.sponsors__item}>
                  <Image
                    src={`${strapiUrl}${url}`}
                    width={item?.img?.width}
                    height={item?.img?.height}
                    alt="sponsor"
                  />
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
