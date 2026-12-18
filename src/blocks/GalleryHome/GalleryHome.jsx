import Image from 'next/image';
import React from 'react';
import strapiConfig from '@/strapiConfig';
import styles from './GalleryHome.module.scss';
import Link from 'next/link';

const GalleryHome = ({ data, gallery }) => {
  const strapiUrl = strapiConfig.api;
  //   console.log(gallery);

  return (
    <section className={styles.galleryHome}>
      <div className="container">
        <h2 dangerouslySetInnerHTML={{ __html: data?.title }} />
        <div className={styles.galleryHome__box}>
          {gallery?.galleryItems
            ?.slice()
            .reverse()
            .slice(0, 3)
            .map((item, index) => (
              <div key={index} className={styles.galleryHome__boxItem}>
                <div>
                  <Image
                    width={400}
                    height={400}
                    src={`${strapiUrl}${item.images?.[0]?.url}`}
                    alt={'gallery image'}
                  />
                </div>
              </div>
            ))}
        </div>
        <Link href={'/gallery'} className={styles.galleryHome__button}>
          View All Events
        </Link>
      </div>
    </section>
  );
};

export default GalleryHome;
