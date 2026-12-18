'use client';

import Image from 'next/image';
import styles from './About.module.scss';
import IconArrow from '@/components/Button/IconArrow';
import useModalStore from '@/store/useVideoModalStore';
import ModalVideo from '@/components/Modal/ModalVideo';
import strapiConfig from '@/strapiConfig';

const About = ({ data }) => {
  const url = strapiConfig.api;

  const videoUrl = `${url}${data?.video?.url}`;

  const openModal = useModalStore((state) => state.openModal);

  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={styles.about__box}>
          <div className={styles.about__boxLeft}>
            <p
              dangerouslySetInnerHTML={{ __html: data?.text }}
              className={styles.about__boxLeftText}
            />
            <Image
              priority
              src={'/about.png'}
              alt={'about image'}
              width={655}
              height={577}
              className={styles.about__boxLeftImage}
            />
            <button
              className={`${styles.about__button} btn`}
              onClick={() => openModal(videoUrl)}
            >
              <div dangerouslySetInnerHTML={{ __html: data?.btn?.text }} />
              <strong>
                <IconArrow />
              </strong>
            </button>
          </div>
          <div className={styles.about__boxRight}>
            <h2
              dangerouslySetInnerHTML={{ __html: data?.title }}
              className={styles.about__boxRightTitle}
            />
            <ul className={styles.about__boxRightList}>
              {data?.cards?.map((item, index) => (
                <li key={index} className={styles.about__boxRightListItem}>
                  <strong>{item?.title}</strong>
                  {item?.description}
                </li>
              ))}
            </ul>
            <p className={styles.about__boxRightSubtitle}>{data?.subtitle}</p>
            <p className={styles.about__boxRightSubtitle2}>{data?.subtitle2}</p>
          </div>
        </div>
      </div>
      <ModalVideo />
    </section>
  );
};

export default About;
