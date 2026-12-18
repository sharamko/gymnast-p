import Button from '@/components/Button/Button';
import Image from 'next/image';
import styles from './Roadmap.module.scss';

const Roadmap = ({ data }) => {
  // console.log(data);

  return (
    <section className={styles.roadmap}>
      <Image
        priority
        src={'/how-line.svg'}
        alt={'roadmap image'}
        width={1510}
        height={336}
        className={styles.roadmap__image}
      />
      <div className="container">
        <h2
          dangerouslySetInnerHTML={{ __html: data?.title }}
          className={styles.roadmap__title}
        />
        <div className={styles.roadmap__list}>
          {data?.cards?.map((item, id) => (
            <div key={id} className={styles.roadmap__item}>
              <p className={styles.roadmap__itemNumber}>{item?.number}</p>
              <p className={styles.roadmap__itemTitle}>{item?.title}</p>
              <p
                dangerouslySetInnerHTML={{ __html: item?.description }}
                className={styles.roadmap__itemDescription}
              />
              {item?.btn && (
                <Button
                  text={item?.btn?.text}
                  iconType={'star'}
                  className={styles.roadmap__button}
                  tag="a"
                  href={item?.btn?.url}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
