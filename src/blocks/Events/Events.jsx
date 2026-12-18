'use client';

import IconBtn from '@/components/Button/IconBtn';
import styles from './Events.module.scss';
import { useEffect, useState } from 'react';
import useModalStore from '@/store/useModalStore';
import strapiConfig from '@/strapiConfig';

const Events = ({ data }) => {
  // console.log(data?.events);

  const strapiUrl = strapiConfig.api;
  const openModal = useModalStore((state) => state.openModal);

  const formatEventDate = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);

    const startMonth = startDate.toLocaleString('en-US', { month: 'long' });
    const endMonth = endDate.toLocaleString('en-US', { month: 'long' });

    const startDay = startDate.getDate();
    const endDay = endDate.getDate();

    const startYear = startDate.getFullYear();
    const endYear = endDate.getFullYear();

    if (startYear !== endYear) {
      return `${startMonth} ${startDay}, ${startYear} – ${endMonth} ${endDay}, ${endYear}`;
    }

    if (startMonth !== endMonth) {
      return `${startMonth} ${startDay} – ${endMonth} ${endDay}, ${startYear}`;
    }

    return `${startMonth} ${startDay} – ${endDay}, ${startYear}`;
  };

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const filteredEvents = isMobile
    ? data?.events
        ?.toReversed()
        ?.filter(
          (item) =>
            !item?.disabled &&
            new Date(item?.registrationDeadline || item?.end) > new Date(),
        )
    : data?.events?.toReversed();

  return (
    <section className={styles.events}>
      <div className="container">
        <h1
          dangerouslySetInnerHTML={{ __html: data?.title }}
          className={styles.events__title}
        />
        <p
          dangerouslySetInnerHTML={{ __html: data?.description }}
          className={styles.events__description}
        />
        <div className={styles.events__list}>
          {filteredEvents?.map((item, id) => (
            <div
              className={`${styles.events__item} ${
                item?.disabled ||
                new Date(
                  item?.registrationDeadline
                    ? item?.registrationDeadline
                    : item?.end,
                ) < new Date()
                  ? styles.events__itemDisabled
                  : ''
              }`}
              key={id}
            >
              <div className={styles.events__itemHead}>
                <h2
                  dangerouslySetInnerHTML={{ __html: item?.title }}
                  className={styles.events__itemHeadTitle}
                />
                <div className={styles.events__itemHeadDate}>
                  <img src="/calendar.svg" alt="calendar" />
                  {formatEventDate(item?.start, item?.end)}
                </div>
              </div>
              <div className={styles.events__itemBody}>
                <div className={styles.events__itemBodyEl}>
                  {item?.info && (
                    <div className={styles.events__itemBodyInfo}>
                      {item?.info?.textItems?.map((info, index) => (
                        <div
                          className={styles.events__itemBodyInfoItem}
                          key={index}
                        >
                          <p>{info.title}</p>
                          <p>{info.value}</p>
                        </div>
                      ))}
                      {(item?.info?.files?.length > 0 ||
                        item?.info?.link?.url) && (
                        <div className={styles.events__itemBodyInfoFiles}>
                          {item?.info?.files?.length > 0 &&
                            item?.info?.files.map((file, index) => (
                              <a
                                key={index}
                                href={`${strapiUrl}${file.url}`}
                                download={file.name}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {file.name}
                              </a>
                            ))}
                          {item?.info?.link?.url && (
                            <div className={styles.events__itemBodyInfoLink}>
                              <a
                                href={item?.info?.link?.url}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {item?.info?.link?.name ||
                                  item?.info?.link?.url}
                              </a>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                  <p
                    dangerouslySetInnerHTML={{ __html: item?.description }}
                    className={styles.events__itemBodyDescription}
                  />
                </div>
                <div className={styles.events__itemBodyButtonBox}>
                  {item?.btn && (
                    <button
                      className={`${styles.events__itemBodyButton} btn`}
                      disabled={
                        item?.disabled ||
                        new Date(
                          item?.registrationDeadline
                            ? item?.registrationDeadline
                            : item?.end,
                        ) < new Date()
                      }
                      onClick={() =>
                        openModal({
                          events: true,
                          title: item?.title,
                        })
                      }
                    >
                      <div>
                        {item?.disabled
                          ? item?.disabledBtnTxt || item?.btn?.text
                          : new Date(item?.registrationDeadline || item?.end) <
                              new Date()
                            ? item?.eventEndedTxt || item?.btn?.text
                            : item?.btn?.text}
                      </div>
                      <strong>
                        <IconBtn />
                      </strong>
                    </button>
                  )}
                  {item?.disabled
                    ? item?.bottomTextEnded && <p>{item?.bottomTextEnded}</p>
                    : new Date(
                          item?.registrationDeadline
                            ? item?.registrationDeadline
                            : item?.end,
                        ) < new Date()
                      ? item?.bottomTextEnded && <p>{item?.bottomTextEnded}</p>
                      : item?.bottomText && <p>{item?.bottomText}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
