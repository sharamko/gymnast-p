'use client';

import styles from './Schedule.module.scss';

const Schedule = ({ data }) => {
  // console.log(data);

  return (
    <section className={styles.schedule}>
      <div className="container">
        <h1 dangerouslySetInnerHTML={{ __html: data?.title }} />
        <div className={styles.schedule__box}>
          {data?.cards?.map((item, id) => (
            <div
              style={item.disabled ? { display: 'none' } : {}}
              className={styles.schedule__item}
              key={id}
            >
              <div className={styles.schedule__itemTop}>
                <h3 className={styles.schedule__itemTitle}>{item.title}</h3>
                <div className={styles.schedule__itemBox}>
                  <p className={styles.schedule__itemBoxText}>
                    Age: <span>{item.age}</span>
                  </p>
                  <p className={styles.schedule__itemBoxText}>
                    Experience level: <span>{item.expLvl}</span>
                  </p>
                </div>
              </div>
              <div className={styles.schedule__itemDown}>
                {item?.cardsItem?.map((card, id) => (
                  <div className={styles.schedule__itemDownCard} key={id}>
                    <div className={styles.schedule__itemDownCardLeft}>
                      {card?.scheduleItems?.map((item, id) => (
                        <p key={id}>{item.schedule}</p>
                      ))}
                    </div>
                    <div className={styles.schedule__itemDownCardRight}>
                      <h4>{card?.locationName}</h4>
                      <p>{card?.address}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schedule;
