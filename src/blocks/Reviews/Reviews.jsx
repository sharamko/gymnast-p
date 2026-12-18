'use client';

import styles from './Reviews.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';
import strapiConfig from '@/strapiConfig';
import { useRef, useEffect } from 'react';

const Reviews = ({ data }) => {
  const url = strapiConfig.api;

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    const swiper = swiperRef.current?.swiper;
    if (swiper && prevRef.current && nextRef.current) {
      swiper.params.navigation.prevEl = prevRef.current;
      swiper.params.navigation.nextEl = nextRef.current;
      swiper.navigation.destroy();
      swiper.navigation.init();
      swiper.navigation.update();
    }
  }, []);

  const renderStars = (rating) => {
    return Array.from({ length: rating }, (_, index) => (
      <li key={index}>
        <img src="/star.svg" alt="star" />
      </li>
    ));
  };

  return (
    <section id="reviews" className={styles.reviews}>
      <div className="container">
        <h2
          dangerouslySetInnerHTML={{ __html: data?.title }}
          className={styles.reviews__title}
        />
        <div className="swiper-container">
          <Swiper
            ref={swiperRef}
            modules={[Navigation, Pagination]}
            pagination={{
              el: '.swiper-pagination',
              clickable: true,
            }}
            spaceBetween={20}
            slidesPerView={'auto'}
            centeredSlides={true}
            loop={true}
            initialSlide={2}
          >
            {data?.cards?.map((slide, index) => (
              <SwiperSlide key={index} className="review-slide">
                <div className={styles.reviews__top}>
                  <ul className={styles.reviews__topList}>
                    {renderStars(slide?.rating || 0)}
                  </ul>
                  <Image
                    src={'/yelp.svg'}
                    alt={'yelp'}
                    width={77}
                    height={31}
                    className={styles.reviews__icon}
                  />
                </div>
                <div className={styles.reviews__body}>
                  <p
                    dangerouslySetInnerHTML={{ __html: slide?.text }}
                    className={styles.reviews__bodyText}
                  />
                  <div className={styles.reviews__info}>
                    <div className={styles.reviews__infoUser}>
                      {slide?.avatar?.url && (
                        <Image
                          src={`${url}${slide?.avatar?.url}`}
                          alt={`photo-${index}`}
                          width={58}
                          height={58}
                          className={styles.reviews__infoUserImg}
                        />
                      )}
                      <p className={styles.reviews__infoUserName}>
                        {slide?.name}
                      </p>
                    </div>
                    <p className={styles.reviews__infoUserDate}>
                      {new Date(slide?.date).toLocaleDateString('en-US', {
                        month: '2-digit',
                        day: '2-digit',
                        year: 'numeric',
                        timeZone: 'America/Los_Angeles',
                      })}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="swiper-controls-box">
            <div className="swiper-controls">
              <button
                ref={prevRef}
                className="swiper-button-prev"
                aria-label="Prev"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="16"
                  viewBox="0 0 15 16"
                  fill="none"
                >
                  <path
                    d="M12.7874 7.91902L2.60012 7.91902M2.60012 7.91902L7.94424 2.90625M2.60012 7.91902L7.94424 13.0935"
                    stroke="#0E0E0D"
                    strokeWidth="1.34337"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <div className="swiper-pagination"></div>
              <button
                ref={nextRef}
                className="swiper-button-next"
                aria-label="Next"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="16"
                  viewBox="0 0 15 16"
                  fill="none"
                >
                  <path
                    d="M12.7874 7.91902L2.60012 7.91902M2.60012 7.91902L7.94424 2.90625M2.60012 7.91902L7.94424 13.0935"
                    stroke="#0E0E0D"
                    strokeWidth="1.34337"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
