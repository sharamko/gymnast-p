'use client';

import Button from '@/components/Button/Button';
import styles from './Hero.module.scss';
import Image from 'next/image';
import useTabsStore from '@/store/useTabsStore';
import IconArrow from '@/components/Button/IconArrow';
import { motion } from 'framer-motion';

const Hero = ({ data }) => {
  const { setActiveTab } = useTabsStore();

  const handleClick = (index) => {
    setActiveTab(index);
  };

  return (
    <section className={styles.hero}>
      <div className="container">
        <Image
          priority
          src={'/hero.png'}
          alt={'hero image'}
          width={873}
          height={796}
          className={styles.hero__image}
        />
        <div className={styles.hero__topBox}>
          <p className={styles.hero__text}>{data?.text}</p>
          <h1
            dangerouslySetInnerHTML={{ __html: data?.title }}
            className={styles.hero__title}
          />
          <p
            dangerouslySetInnerHTML={{ __html: data?.description }}
            className={styles.hero__description}
          />
          <Image
            priority
            src={'/hero-mob.png'}
            alt={'hero image'}
            width={490}
            height={404}
            className={styles.hero__imageMob}
          />
          <div className={styles.hero__buttonsBox}>
            <Button
              text={data?.btn?.text}
              iconType={'star'}
              className={styles.hero__button}
              location={' '}
              program={' '}
            />
            <p className={styles.hero__spots}>Spots are limited!</p>
          </div>
        </div>
        <div className={styles.hero__downBox}>
          <p
            dangerouslySetInnerHTML={{ __html: data?.bottomText }}
            className={styles.hero__downBoxText}
          />
          <div className={styles.hero__downBoxList}>
            <motion.div
              className={styles.hero__downBoxListWrap}
              variants={{
                animate: {
                  x: ['0%', '-95%'],
                  transition: {
                    x: {
                      repeat: Infinity,
                      repeatType: 'reverse',
                      duration: 30,
                      ease: 'linear',
                    },
                  },
                },
              }}
              animate="animate"
            >
              {data?.bottomItem?.map((item, index) => (
                <a
                  href="#program"
                  onClick={() => handleClick(index)}
                  key={index}
                  className={`${styles.hero__downBoxListItem} btn`}
                >
                  <div>
                    {item?.title}
                    {item?.description && <span>{item?.description}</span>}
                  </div>
                  <strong>
                    <IconArrow />
                  </strong>
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
