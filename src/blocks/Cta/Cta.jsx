import Button from '@/components/Button/Button';
import styles from './Cta.module.scss';
import Image from 'next/image';

const Cta = ({ data, page }) => {
  return (
    <section className={styles.cta}>
      <div className="container">
        <div className={styles.cta__box}>
          <h2
            dangerouslySetInnerHTML={{ __html: data?.title }}
            className={styles.cta__title}
          />
          <p
            dangerouslySetInnerHTML={{ __html: data?.description }}
            className={styles.cta__description}
          />
          <Image
            src={`${page === 'competition' ? '/cta2.png' : '/cta1.png'}`}
            alt={'cta image'}
            width={`${page === 'competition' ? '760' : '803'}`}
            height={`${page === 'competition' ? '676' : '712'}`}
            className={styles.cta__image}
          />
          <Button
            text={data?.btn?.text}
            iconType={'star'}
            className={styles.cta__button}
          />
        </div>
      </div>
    </section>
  );
};

export default Cta;
