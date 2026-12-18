'use client';

import { useState, useEffect } from 'react';
import styles from './Modal.module.scss';
import useModalStore from '@/store/useModalStore';

const ModalSelects = ({ data, modalData, customErrors }) => {
  const {
    selectedProgram,
    selectedLocation,
    setSelectedProgram,
    setSelectedLocation,
  } = useModalStore();

  const [isProgramsOpen, setProgramsOpen] = useState(false);
  const [isLocationsOpen, setLocationsOpen] = useState(false);
  const [isLocationDisabled, setLocationDisabled] = useState(true);

  useEffect(() => {
    if (modalData?.program) {
      const foundProgram = data?.tabs?.find(
        (program) => program.modalName === modalData.program
      );

      if (foundProgram) {
        setSelectedProgram(foundProgram);

        const availableLocations = foundProgram.chooseItems?.filter(
          (item) => !item?.disabled
        );

        if (availableLocations.length === 1) {
          setSelectedLocation(availableLocations[0].place);
          useModalStore.setState((state) => ({
            modalData: {
              ...state.modalData,
              location: availableLocations[0].place,
            },
          }));
          setLocationDisabled(true);
        } else if (foundProgram.doubleLocation) {
          const levelThreeLocations = availableLocations
            .slice(0, 2)
            .map((item) => item?.place)
            .join(', ');

          setSelectedLocation(levelThreeLocations);
          useModalStore.setState((state) => ({
            modalData: { ...state.modalData, location: levelThreeLocations },
          }));
          setLocationDisabled(true);
        } else {
          setSelectedLocation(modalData.location || null);
          setLocationDisabled(false);
        }
      }
    }
  }, [
    modalData?.program,
    modalData?.location,
    data?.tabs,
    setSelectedProgram,
    setSelectedLocation,
  ]);

  const handleProgramSelect = (program) => {
    setSelectedProgram(program);
    const newLocation =
      program.chooseItems?.length === 1 ? program.chooseItems[0].place : null;
    setSelectedLocation(newLocation);

    useModalStore.setState((state) => ({
      modalData: {
        ...state.modalData,
        program: program.modalName,
        location: newLocation,
      },
    }));

    setLocationDisabled(!newLocation && program.chooseItems?.length !== 1);

    setProgramsOpen(false);
    setLocationsOpen(false);
  };

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
    useModalStore.setState((state) => ({
      modalData: { ...state.modalData, location },
    }));
    setLocationsOpen(false);
  };

  const filteredLocations =
    selectedProgram?.chooseItems?.filter((item) => !item?.disabled) || [];

  return (
    <div className={styles.modal__selects}>
      <div
        className={`${styles.modal__selectBox} ${
          isProgramsOpen ? styles.open : ''
        }`}
        onClick={() => setProgramsOpen(!isProgramsOpen)}
      >
        <div className={styles.modal__select}>
          <h4>
            {selectedProgram
              ? selectedProgram.modalName
              : data?.preferredProgramTitle}
          </h4>
        </div>
        {isProgramsOpen && (
          <div className={`${styles.modal__selectBody} ${styles.openBody}`}>
            {data?.tabs?.map((program) => (
              <div
                key={program.id}
                className={styles.modal__selectItem}
                onClick={() => handleProgramSelect(program)}
              >
                {program.modalName}
              </div>
            ))}
          </div>
        )}
        {customErrors?.program && (
          <p className={styles.modal__error}>{customErrors.program}</p>
        )}
      </div>

      <div
        className={`${styles.modal__selectBox} ${
          isLocationsOpen ? styles.open : ''
        }`}
        onClick={() =>
          !isLocationDisabled &&
          selectedProgram &&
          filteredLocations.length > 1 &&
          setLocationsOpen(!isLocationsOpen)
        }
        style={{
          opacity: isLocationDisabled ? 0.5 : 1,
          pointerEvents: isLocationDisabled ? 'none' : 'auto',
        }}
      >
        <div
          className={`${styles.modal__select} ${
            !selectedProgram ? styles.disabled : ''
          }`}
        >
          <h4>
            {selectedLocation ? selectedLocation : data?.preferredLocationText}
          </h4>
        </div>
        {isLocationsOpen && selectedProgram && filteredLocations.length > 1 && (
          <div className={`${styles.modal__selectBody} ${styles.openBody}`}>
            {filteredLocations.length > 0 ? (
              filteredLocations.map((item) => (
                <div
                  key={item?.place}
                  className={styles.modal__selectItem}
                  onClick={() => handleLocationSelect(item?.place)}
                >
                  {item?.place}
                  <br />
                  <b>{item?.address}</b>
                  <br />
                  <span dangerouslySetInnerHTML={{ __html: item?.days }} />
                </div>
              ))
            ) : (
              <div className={styles.modal__selectItemDisabled}>
                No locations available
              </div>
            )}
          </div>
        )}
        {customErrors?.location && (
          <p className={styles.modal__error}>{customErrors.location}</p>
        )}
      </div>
    </div>
  );
};

export default ModalSelects;
