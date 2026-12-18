'use client';

import Image from 'next/image';
import styles from './Gallery.module.scss';
import strapiConfig from '@/strapiConfig';
import { useState } from 'react';

const Gallery = ({ data }) => {
  // console.log(data);
  const strapiUrl = strapiConfig.api;

  const [visibleEvents, setVisibleEvents] = useState(3);
  const [activeIndexes, setActiveIndexes] = useState(
    data?.galleryItems?.map(() => 0) || [],
  );
  const handleSlide = (itemIndex, direction, imagesLength) => {
    setActiveIndexes((prev) => {
      const newIndexes = [...prev];
      if (direction === 'prev') {
        newIndexes[itemIndex] =
          (newIndexes[itemIndex] - 1 + imagesLength) % imagesLength;
      } else {
        newIndexes[itemIndex] = (newIndexes[itemIndex] + 1) % imagesLength;
      }
      return newIndexes;
    });
  };

  const handleThumbnailClick = (itemIndex, imageIndex) => {
    setActiveIndexes((prev) => {
      const newIndexes = [...prev];
      newIndexes[itemIndex] = imageIndex;
      return newIndexes;
    });
  };

  const handleViewMore = () => {
    setVisibleEvents((prev) => prev + 4);
  };

  return (
    <section className={styles.gallery}>
      <div className="container">
        <h1 dangerouslySetInnerHTML={{ __html: data?.title }} />
        <div className={styles.gallery__box}>
          {data?.galleryItems
            ?.slice()
            .reverse()
            .slice(0, visibleEvents)
            .map((item, itemIndex) => (
              <div className={styles.gallery__item} key={itemIndex}>
                <h2>{item?.title}</h2>
                <div className={styles.gallery__itemTop}>
                  <div className={styles.gallery__sliderWrapper}>
                    <div className={styles.gallery__itemImageBox}>
                      <Image
                        priority
                        src={`${strapiUrl}${
                          item?.images[activeIndexes[itemIndex]]?.url
                        }`}
                        alt={'gallery image'}
                        width={486}
                        height={486}
                        className={styles.gallery__itemImage}
                      />
                    </div>
                    <div className={styles.gallery__counter}>
                      {activeIndexes[itemIndex] + 1} / {item?.images?.length}
                    </div>
                    <button
                      className={styles.gallery__arrowLeft}
                      onClick={() =>
                        handleSlide(itemIndex, 'prev', item?.images?.length)
                      }
                    >
                      <img src="/slider-btn.svg" alt="arrow" />
                    </button>
                    <button
                      className={styles.gallery__arrowRight}
                      onClick={() =>
                        handleSlide(itemIndex, 'next', item?.images?.length)
                      }
                    >
                      <img src="/slider-btn.svg" alt="arrow" />
                    </button>
                  </div>
                </div>
                <div className={styles.gallery__itemDown}>
                  {item?.images?.map((image, imgIndex) => (
                    <Image
                      src={`${strapiUrl}${image?.url}`}
                      alt={'gallery image'}
                      className={`${styles.gallery__itemDownImage} ${
                        activeIndexes[itemIndex] === imgIndex
                          ? styles.gallery__itemDownImage_active
                          : ''
                      }`}
                      width={96}
                      height={94}
                      key={imgIndex}
                      onClick={() => handleThumbnailClick(itemIndex, imgIndex)}
                    />
                  ))}
                </div>
              </div>
            ))}
          {data?.galleryItems?.length > visibleEvents && (
            <button onClick={handleViewMore} className={styles.gallery__button}>
              View More Events
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
