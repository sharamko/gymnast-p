import Image from 'next/image';
import styles from './Footer.module.scss';
import Link from 'next/link';

const FooterContainer = ({ data }) => {
  // console.log(data.data.develop);
  // console.log(data.data.socials);

  return (
    <div className={styles.footer__container}>
      <div className={styles.footer__top}>
        <div className={styles.footer__topLogo}>
          <Link href="/" className={styles.footer__logo}>
            <Image
              src={'/footer-logo.png'}
              alt={'logo'}
              width={66}
              height={59}
            />
          </Link>
          <p
            dangerouslySetInnerHTML={{ __html: data?.data?.text }}
            className={styles.footer__text}
          />
        </div>
        <ul className={styles.footer__topNavList}>
          {data?.data?.nav?.map((item, id) => (
            <li key={id}>
              <Link
                target={item?.targetBlank ? '_blank' : ''}
                rel={item?.targetBlank ? 'nofollow' : ''}
                href={item?.url}
              >
                {item?.text}
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.footer__topContacts}>
          <a
            href={`tel:${data?.data?.tel}`}
            className={styles.footer__topContactsLink}
          >
            <Image src={'/tel.svg'} alt={'phone'} width={32} height={32} />
            {data?.data?.tel}
          </a>
          <a
            href={`mailto:${data?.data?.email}`}
            className={styles.footer__topContactsLink}
          >
            <Image
              src={'/footer-mail.svg'}
              alt={'email'}
              width={32}
              height={32}
            />
            {data?.data?.email}
          </a>
          <p className={styles.footer__topContactsText}>
            <Image src={'/location.svg'} alt={'email'} width={32} height={32} />
            {data?.data?.hours}
          </p>
        </div>
      </div>
      <div className={styles.footer__bottom}>
        <p className={styles.footer__bottomCopy}>{data?.data?.copy}</p>
        <ul className={styles.footer__bottomListDocs}>
          {data?.data?.docs?.map((item, id) => (
            <li key={id}>
              <Link href={item?.url}>{item?.text}</Link>
            </li>
          ))}
        </ul>
        <ul className={styles.footer__bottomListSocials}>
          {data?.data?.socials?.map((item, id) => (
            <li key={id}>
              <a
                href={item?.url}
                target={item?.targetBlank ? '_blank' : ''}
                rel={item?.targetBlank ? 'nofollow' : ''}
              >
                {item?.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Link
        href={`${data?.data?.develop?.url}`}
        target="_blank"
        className={styles.footer__develop}
      >
        Design & code by
        <Image src="/web&tori.svg" alt="Logo company" width={77} height={24} />
      </Link>
    </div>
  );
};

export default FooterContainer;
