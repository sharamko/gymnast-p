import styles from './ThanksPage.module.scss';
import Link from 'next/link';
import IconBtn from '@/components/Button/IconBtn';
import Image from 'next/image';

const ThanksPage = ({ data }) => {
  if (!data) {
    return (
      <>
        <h1>Thanks</h1>
        <Link href="/" className={`${styles.thanks__btn} btn`}>
          <div>Back to Homepage</div>
          <strong>
            <IconBtn />
          </strong>
        </Link>
      </>
    );
  }
  return (
    <section className={styles.thanks}>
      <div className="container">
        <div className={styles.thanks__container}>
          <Image
            src="/thanks-left.svg"
            alt=""
            className={styles.thanks__left}
            width={300}
            height={800}
          />
          <Image
            src="/thanks-right.svg"
            alt=""
            className={styles.thanks__right}
            width={300}
            height={800}
          />
          <Image
            src="/thanks-top.svg"
            alt=""
            className={styles.thanks__top}
            width={130}
            height={800}
          />
          <Image
            src="/thanks-bottom.svg"
            alt=""
            className={styles.thanks__bottom}
            width={130}
            height={800}
          />
          <p className={styles.thanks__topText}>{data?.topText}</p>
          <h1 className={styles.thanks__title}>{data?.title}</h1>
          <p className={styles.thanks__description}>{data?.description}</p>
          <Link href={data?.btn?.url} className={`${styles.thanks__btn} btn`}>
            <div>{data?.btn?.text}</div>
            <strong>
              <IconBtn />
            </strong>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ThanksPage;
