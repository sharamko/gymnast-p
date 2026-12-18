'use client';

import Button from '@/components/Button/Button';
import ChooseItems from './ChooseItems';
import styles from './Program.module.scss';
import strapiConfig from '@/strapiConfig';
import Image from 'next/image';
import IconDown from '@/components/Button/IconDown';
import useTabsStore from '@/store/useTabsStore';
import { useEffect, useRef, useState } from 'react';

const Program = ({ data }) => {
  const url = strapiConfig.api;

  const { activeTab, setActiveTab } = useTabsStore();
  const [selectedLocation, setSelectedLocation] = useState(null);


  const [showLeftBlur, setShowLeftBlur] = useState(false);
  const [showRightBlur, setShowRightBlur] = useState(false);
  const tabsRef = useRef(null);
  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
  };
  useEffect(() => {
  const el = tabsRef.current;
  if (!el) return;

  const handleScroll = () => {
    const { scrollLeft, scrollWidth, clientWidth } = el;

    setShowLeftBlur(scrollLeft > 10);
    setShowRightBlur(scrollLeft + clientWidth < scrollWidth - 10);
  };

  handleScroll(); // Проверка при загрузке
  el.addEventListener('scroll', handleScroll);
  return () => el.removeEventListener('scroll', handleScroll);
}, []);


  return (
    <section id="program" className={styles.program}>
      <div className="container">
        <h2
          dangerouslySetInnerHTML={{ __html: data?.title }}
          className={styles.program__title}
        />
        <div className={styles.program__wrap}>
          <img src="/hand.svg" alt="icon" className={styles.program__icon} />
          {showLeftBlur && <div className={styles.program__blurLeft}></div>}
          {showRightBlur && <div className={styles.program__blurRight}></div>}
          <div className={styles.program__tabsHeader} ref={tabsRef}>
            {data?.tabs?.map((item, id) => (
              <div
                key={id}
                className={`${styles.program__tabsHeaderBtn} ${
                  activeTab === id ? styles.program__tabsHeaderBtnActive : ''
                }`}
                onClick={() => setActiveTab(id)}
              >

                <div className={styles.program__tabsHeaderBtnText}>
                  <p>{item?.title}</p>
                  {item?.headDescription && <p>{item?.headDescription}</p>}
                </div>
                <IconDown />
              </div>
            ))}
          </div>

          <div>
            {data?.tabs?.map((item, id) => (
              <div
                key={id}
                className={`${styles.program__card} ${
                  activeTab === id ? styles.program__cardActive : ''
                }`}
              >
                <div className={styles.program__cardLeft}>
                  <div className={styles.program__cardLeftTitleBox}>
                    <div className={styles.program__cardLeftTitleBoxWrap}>
                      {item?.img?.url && (
                        <Image
                          src={`${url}${item?.img?.url}`}
                          alt="img"
                          width={84}
                          height={84}
                          className={styles.program__cardLeftImage}
                        />
                      )}
                      <h3>{item?.title}</h3>
                    </div>
                    <ul>
                      {item?.requirements?.map((item, id) => (
                        <li key={id}>
                          {item?.title} <span>{item?.description}</span>{' '}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p
                    dangerouslySetInnerHTML={{ __html: item?.text }}
                    className={styles.program__cardLeftText}
                  />
                  {item?.chooseItems && (
                    <ChooseItems
                      items={item?.chooseItems}
                      choose={item?.choose}
                      onSelect={handleLocationSelect}
                    />
                  )}
                  <div className={styles.program__buttonBox}>
                    <Button
                      text={item?.btn[0]?.text}
                      iconType={'star'}
                      className={styles.program__button}
                      source="hero"
                      program={item?.modalName}
                      location={selectedLocation}
                    />
                    <p dangerouslySetInnerHTML={{ __html: item?.spots }} />
                  </div>
                </div>
                <div className={styles.program__cardRight}>
                  {item?.img?.url && (
                    <Image
                      src={`${url}${item?.img?.url}`}
                      alt="img"
                      width={384}
                      height={384}
                      className={styles.program__cardRightImage}
                      priority
                    />
                  )}
                  <div className={styles.program__cardRightBadges}>
                    <div className={styles.program__cardRightList}>
                      {item?.badges.slice(0, 2).map((item, id) => (
                        <div
                          key={id}
                          className={styles.program__cardRightListItem}
                        >
                          {item?.text}
                        </div>
                      ))}
                    </div>
                    <div className={styles.program__cardRightList}>
                      {item?.badges[2] && (
                        <div
                          key={item?.badges[2].id}
                          className={styles.program__cardRightListItem}
                        >
                          {item?.badges[2].text}
                        </div>
                      )}
                    </div>
                    <div className={styles.program__cardRightList}>
                      {item?.badges[3] && (
                        <div
                          key={item?.badges[3].id}
                          className={styles.program__cardRightListItem}
                        >
                          {item?.badges[3].text}
                        </div>
                      )}
                      {item?.icon1?.url && (
                        <Image
                          src={`${url}${item?.icon1?.url}`}
                          alt="img"
                          width={36}
                          height={36}
                          priority
                        />
                      )}
                      {item?.icon2?.url && (
                        <Image
                          src={`${url}${item?.icon2?.url}`}
                          alt="img"
                          width={36}
                          height={36}
                          priority
                        />
                      )}
                    </div>
                    <div className={styles.program__cardRightExpertise}>
                      <p>{item?.expertise.title}</p>
                      <p>{item?.expertise.description}</p>
                    </div>
                  </div>
                  <Image
                    src={'/decor.png'}
                    alt="decor"
                    width={557}
                    height={727}
                    className={styles.program__cardRightDecor}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Program;
