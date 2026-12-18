'use client';

import Image from 'next/image';
import styles from './Header.module.scss';
import Link from 'next/link';
import Burger from './Burger';
import useBurgerStore from '@/store/useBurgerStore';
import useModalStore from '@/store/useModalStore';

const HeaderContainer = ({ data, footerData }) => {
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
    <div
      className={`${styles.header__container} ${
        isOpen ? styles.header__containerOpen : ''
      }`}
    >
      <Link href="/" className={styles.header__logo}>
        <Image
          src={isOpen ? '/footer-logo.png' : '/Logo.png'}
          alt={'logo'}
          width={66}
          height={59}
        />
      </Link>
      <nav className={styles.header__nav}>
        <ul className={styles.header__navList}>
          {data?.data?.nav?.map((item, id) => (
            <li key={id}>
              <Link href={item?.url}>{item?.text}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.header__right}>
        <a href={`tel:${data?.data?.tel}`} className={styles.header__rightTel}>
          <Image src={'/icon-tel.svg'} alt={'phone'} width={32} height={32} />
          {data?.data?.tel}
        </a>
        <button className={styles.header__rightBtn} onClick={handleOpenModal}>
          {data?.data?.btn?.text}
        </button>
        {footerData?.parentBtn?.url && (
          <Link
            href={footerData?.parentBtn?.url}
            className={styles.header__rightBtn2}
            target={footerData?.parentBtn?.targetBlank ? '_blank' : ''}
          >
            {footerData?.parentBtn?.text}
          </Link>
        )}
        <button className={styles.header__burger} onClick={toggleBurger}>
          <img src={isOpen ? '/close.svg' : '/open.svg'} alt="toggle burger" />
        </button>
      </div>
    </div>
  );
};

export default HeaderContainer;
