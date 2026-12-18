'use client';

import useModalStore from '@/store/useModalStore';
import styles from './Modal.module.scss';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import IconBtn from '@/components/Button/IconBtn';
import ModalSelects from './Selects';

const schema = yup.object().shape({
  name: yup.string(),
  email: yup.string().required('Email required').email('Invalid email'),
  comment: yup.string(),
  phone: yup.string().min(10, 'Phone number must be at least 10 characters'),
});

const Modal = ({ data, form }) => {
  const { isOpen, modalData, closeModal, selectedProgram, selectedLocation } =
    useModalStore();

  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const adminEmail = form?.adminEmail;

  const [customErrors, setCustomErrors] = useState({});


  useEffect(() => {
    setCustomErrors({});
  }, [selectedProgram]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const handleFormSubmit = async (data) => {
    const formattedPhone = data?.phone?.replace(/[^+\d]/g, '') || '-';

    const errors = {};

    if (!selectedProgram && !modalData?.events) {
      errors.program = 'Please select a program';
    }
    if (!selectedLocation && !modalData?.events) {
      errors.location = 'Please select a location';
    }

    if (Object.keys(errors).length > 0) {
      setCustomErrors(errors);
      return;
    }

    const form = new FormData();
    form.append('name', data?.name || '-');
    form.append('email', data?.email);
    form.append('phone', formattedPhone);
    form.append(
      'comment',
      modalData?.events ? modalData?.title : data?.comment || '-'
    );
    form.append('program', selectedProgram?.modalName || '-');
    form.append('location', selectedLocation || '-');
    form.append('adminEmail', adminEmail || 'grandrhythmics@gmail.com');

    try {
      setLoading(true);
      const response = await fetch('/api/sender', {
        method: 'POST',
        body: form,
      });

      const result = await response.json();

      if (result.success) {
        reset();
        closeModal();
        router.replace('/thanks');
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setCustomErrors({});
    }
  };

  if (!isOpen || !data) return;

  return (
    <div className={styles.modal} onClick={closeModal}>
      <div
        className={styles.modal__content}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={closeModal} className={styles.modal__close}>
          <img src="/close-modal.svg" alt="icon" />
        </button>
        <form
          className={styles.modal__form}
          onSubmit={handleSubmit(handleFormSubmit)}
        >
          <h2 className={styles.modal__title}>
            {modalData?.events ? data?.modalTitleEvents : data?.modalTitle}
          </h2>
          <div className={styles.modal__inputBox}>
            <input
              type="text"
              id="name"
              placeholder={`${form?.name}`}
              {...register('name')}
              className={`${errors.name ? styles.modal__inputError : ''}`}
            />
            {errors.name && (
              <p className={styles.modal__error}>{errors.name.message}</p>
            )}
          </div>

          <div className={styles.modal__inputBox}>
            <input
              type="phone"
              id="phone"
              placeholder={'+1 (123) 456-7890'}
              {...register('phone')}
              className={`${errors.phone ? styles.modal__inputError : ''}`}
            />
            {errors.phone && (
              <p className={styles.modal__error}>{errors.phone.message}</p>
            )}
          </div>
          <div className={styles.modal__inputBox}>
            <input
              type="email"
              id="email"
              placeholder={`${form?.email}`}
              {...register('email')}
              className={`${errors.email ? styles.modal__inputError : ''}`}
            />
            {errors.email && (
              <p className={styles.modal__error}>{errors.email.message}</p>
            )}
          </div>
          {!modalData?.events && (
            <ModalSelects
              data={data}
              modalData={modalData}
              customErrors={customErrors}
            />
          )}
          <button
            disabled={loading}
            style={{
              opacity: loading ? 0.5 : 1,
            }}
            type="submit"
            className={`${styles.modal__submitBtn} btn`}
          >
            <div>{loading ? 'Sending...' : form?.btn?.text}</div>

            <strong>
              <IconBtn />
            </strong>
          </button>
          <div className={styles.modal__policy}>
            {form?.agree}{' '}
            <Link
              className={styles.modal__policy_link}
              href={`${form?.terms?.url}` || '#'}
              onClick={closeModal}
            >
              {form?.terms?.text}
            </Link>
            {', '}
            <Link
              className={styles.modal__policy_link}
              href={`${form?.policy?.url}` || '#'}
              onClick={closeModal}
            >
              {form?.policy?.text}
            </Link>
            {', '}
            <Link
              className={styles.modal__policy_link}
              href={`${form?.disclaimer?.url}` || '#'}
              onClick={closeModal}
            >
              {form?.disclaimer?.text}
            </Link>
            {' and '}
            <Link
              className={styles.modal__policy_link}
              href={`${form?.cookie?.url}` || '#'}
              onClick={closeModal}
            >
              {form?.cookie?.text}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;
