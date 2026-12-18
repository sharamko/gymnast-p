import MapWithInfoWindows from './Map';
import styles from './Contacts.module.scss';
import EmailForm from './Form';

const Contacts = ({ data }) => {
  // console.log(data);

  return (
    <section id="contacts" className={styles.contacts}>
      <div className="container">
        <div className={styles.contacts__box}>
          <EmailForm data={data} />
          <MapWithInfoWindows data={data} />
        </div>
      </div>
    </section>
  );
};

export default Contacts;
