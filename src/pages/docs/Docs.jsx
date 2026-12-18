import styles from './Docs.module.scss';

const Docs = ({ data }) => {

  const formatDate = (dateString) => {
    if (!dateString) return "";
  
    const date = new Date(dateString);
    const options = { year: "numeric", month: "2-digit", day: "2-digit" };
  
    return `${date.toLocaleDateString("en-US", options).replace(/\//g, "/")}`;
  };
  

  return (
    <main>
      <section className={styles.docs}>
        <div className="container">
          <div className={styles.docs__box}>
            <h1 className={styles.docs__title}>{data?.title}</h1>
            <h5>{data?.dateDescription} {formatDate(data?.date)}</h5>
            <div dangerouslySetInnerHTML={{ __html: data?.text }} />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Docs;
