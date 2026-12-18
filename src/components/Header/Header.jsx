import { getData } from '@/lib/getData';
import Modal from '@/components/Modal/Modal';
import HeaderContainer from './HeaderContainer';
import styles from './Header.module.scss';

const Header = async () => {
  const document = await getData('en', 'header');
  const documentFooter = await getData('en', 'footer');
  const documentMain = await getData('en', 'mainpage');
  const blockTariffs = documentMain?.data?.blocks?.find(
    (block) => block?.__component === 'blocks.program'
  );
  const formData = documentMain?.data?.blocks?.find(
    (block) => block?.__component === 'blocks.contacts'
  );

  return (
    <header className={styles.header}>
      <div className="container-header">
        <HeaderContainer data={document} footerData={documentFooter?.data} />
        <Modal data={blockTariffs} form={formData} />
      </div>
    </header>
  );
};

export default Header;
