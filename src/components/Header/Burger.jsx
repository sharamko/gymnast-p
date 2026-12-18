'use client';

import useBurgerStore from '@/store/useBurgerStore';
import styles from './Header.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import Button from '../Button/Button';
import useModalStore from '@/store/useModalStore';

const Burger = ({ data, headerData }) => {
  const { isOpen, toggleBurger } = useBurgerStore();

  const { openModal } = useModalStore();

  const handleOpenModal = () => {
    openModal({
      source: 'header',
      program: null,
      location: null,
      events: false,
      title: null,
    });
  };

  return (
    <div className={`${styles.burger} ${isOpen ? styles.burgerOpen : ''}`}>
      <ul className={styles.burger__list}>
        {data?.data?.nav?.map((item, id) => (
          <li key={id}>
            <Link
              onClick={item?.targetBlank ? null : toggleBurger}
              target={item?.targetBlank ? '_blank' : ''}
              rel={item?.targetBlank ? 'nofollow' : ''}
              href={item?.url}
            >
              {item?.text}
            </Link>
          </li>
        ))}
      </ul>
      <div className={styles.burger__btns}>
        <Button
          text={headerData?.btn?.text}
          iconType={'star'}
          className={styles.burger__button1}
          location={' '}
          program={' '}
        />
        {data?.data?.parentBtn?.url && (
          <Link
            href={data?.data?.parentBtn?.url}
            className={styles.burger__button2}
            target={data?.data?.parentBtn?.targetBlank ? '_blank' : ''}
          >
            {data?.data?.parentBtn?.text}
          </Link>
        )}
      </div>
      <div className={styles.burger__contacts}>
        <a
          href={`tel:${data?.data?.tel}`}
          className={styles.burger__contactsLink}
        >
          <Image src={'/tel.svg'} alt={'phone'} width={32} height={32} />
          {data?.data?.tel}
        </a>
        <a
          href={`mailto:${data?.data?.email}`}
          className={styles.burger__contactsLink}
        >
          <Image
            src={'/footer-mail.svg'}
            alt={'email'}
            width={32}
            height={32}
          />
          {data?.data?.email}
        </a>
        <p className={styles.burger__contactsText}>
          <Image src={'/location.svg'} alt={'email'} width={32} height={32} />
          {data?.data?.hours}
        </p>
      </div>
      <ul className={styles.burger__listSocials}>
        {data?.data?.socials?.map((item, id) => (
          <li key={id}>
            <a href={item?.url}>{item?.text}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Burger;
