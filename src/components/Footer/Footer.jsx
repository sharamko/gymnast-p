import { getData } from '@/lib/getData';
import FooterContainer from './FooterContainer';
import styles from './Footer.module.scss';
import Burger from '../Header/Burger';

const Footer = async () => {
  const document = await getData('en', 'footer');
  const documentHeader = await getData('en', 'header');

  return (
    <footer className={styles.footer}>
      <div className="container">
        <FooterContainer data={document} />
        <Burger data={document} headerData={documentHeader?.data} />
      </div>
    </footer>
  );
};

export default Footer;
