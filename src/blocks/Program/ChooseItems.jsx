import { useState } from 'react';
import styles from './Program.module.scss';

const ChooseItems = ({ items, choose, onSelect }) => {
  const enabledItems = items?.filter((item) => !item?.disabled);
  const [selected, setSelected] = useState(null);

  const handleChange = (e, item) => {
    setSelected(item?.id);
    onSelect(item?.place);
  };

  return (
    <div className={styles.program__choose}>
      <p className={styles.program__chooseTitle}>{choose}</p>
      <div className={styles.program__chooseLine}></div>
      {enabledItems?.length === 1 || enabledItems[0].single ? (
        <div className={styles.program__chooseBoxWithoutRadio}>
          {enabledItems?.map((item, index) => (
            <div className={styles.program__chooseItem} key={index}>
              <div className={styles.program__chooseItemLeft}>
                <h4>{item?.place}</h4>
                <p dangerouslySetInnerHTML={{ __html: item?.address }} />
              </div>
              <div
                dangerouslySetInnerHTML={{ __html: item?.days }}
                className={styles.program__chooseItemRight}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.program__chooseBox}>
          {enabledItems?.map((item, index) => (
            <label key={item?.id} className={styles.program__chooseCustomRadio}>
              <input
                type="radio"
                name={item?.id}
                value={item?.id}
                checked={selected === item?.id}
                onChange={(e) => handleChange(e, item)}
                className={styles.program__chooseCustomRadioCheck}
              />
              <div className={styles.program__chooseItem}>
                <div className={styles.program__chooseItemLeft}>
                  <h4>{item?.place}</h4>
                  <p>{item?.address}</p>
                </div>
                <div
                  dangerouslySetInnerHTML={{ __html: item?.days }}
                  className={styles.program__chooseItemRight}
                />
              </div>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChooseItems;
