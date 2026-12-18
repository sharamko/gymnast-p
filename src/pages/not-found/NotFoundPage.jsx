import IconBtn from '@/components/Button/IconBtn';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Page404.module.scss';

const NotFoundPage = ({ data }) => {
  if (!data) {
    return <h1>Not found</h1>;
  }

  return (
    <section className={styles.notFound}>
      <div className="container">
        <div className={styles.notFound__container}>
          <Image
            src="/thanks-left.svg"
            alt=""
            className={styles.notFound__left}
            width={300}
            height={800}
          />
          <Image
            src="/thanks-right.svg"
            alt=""
            className={styles.notFound__right}
            width={300}
            height={800}
          />
          <Image
            src="/404-girl.png"
            alt=""
            className={styles.notFound__img}
            width={149}
            height={325}
          />
          <p className={styles.notFound__subtitle}>404</p>
          <h1 className={styles.notFound__title}>{data?.title}</h1>
          <p className={styles.notFound__description}>{data?.description}</p>
          <Link href={data?.btn?.url} className={`${styles.notFound__btn} btn`}>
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

export default NotFoundPage;
