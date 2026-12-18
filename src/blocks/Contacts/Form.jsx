'use client';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Link from 'next/link';

import styles from './Contacts.module.scss';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import IconBtn from '@/components/Button/IconBtn';

const schema = yup.object().shape({
  name: yup.string(),
  email: yup.string().required('Email required').email('Invalid email'),
  comment: yup.string(),
  phone: yup.string().min(10, 'Phone number must be at least 10 characters'),
});

const EmailForm = ({ data }) => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const adminEmail = data?.adminEmail;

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

    const form = new FormData();
    form.append('name', data?.name || '-');
    form.append('email', data?.email);
    form.append('phone', formattedPhone);
    form.append('comment', data?.phonephone?.replace(/[^+\d]/g, '') || '-');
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
        router.replace('/thanks');
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className={styles.contacts__form}
    >
      <h2
        dangerouslySetInnerHTML={{ __html: data?.title }}
        className={styles.contacts__title}
      />
      <p className={styles.contacts__description}>{data?.description}</p>
      <div className={styles.contacts__inputBox}>
        <input
          type="text"
          id="name"
          placeholder={`${data?.name}`}
          {...register('name')}
          className={`${errors.name ? styles.contacts__inputError : ''}`}
        />
        {errors.name && (
          <p className={styles.contacts__error}>{errors.name.message}</p>
        )}
      </div>

      <div className={styles.contacts__inputBox}>
        <input
          type="phone"
          id="phone"
          placeholder={'+1 (123) 456-7890'}
          {...register('phone')}
          className={`${errors.phone ? styles.contacts__inputError : ''}`}
        />
        {errors.phone && (
          <p className={styles.contacts__error}>{errors.phone.message}</p>
        )}
      </div>
      <div className={styles.contacts__inputBox}>
        <input
          type="email"
          id="email"
          placeholder={`${data?.email}`}
          {...register('email')}
          className={`${errors.email ? styles.contacts__inputError : ''}`}
        />
        {errors.email && (
          <p className={styles.contacts__error}>{errors.email.message}</p>
        )}
      </div>

      <div className={styles.contacts__inputBoxTextarea}>
        <textarea
          id="comment"
          placeholder={data?.message}
          {...register('comment')}
        />
      </div>

      <button
        disabled={loading}
        style={{
          opacity: loading ? 0.5 : 1,
        }}
        type="submit"
        className={`${styles.contacts__submitBtn} btn`}
      >
        <div>{loading ? 'Sending...' : data?.btn?.text}</div>
        <strong>
          <IconBtn />
        </strong>
      </button>

      <div className={styles.contacts__policy}>
        {data?.agree}{' '}
        <Link
          className={styles.contacts__policy_link}
          href={`${data?.terms?.url}` || '#'}
        >
          {data?.terms?.text}
        </Link>
        {', '}
        <Link
          className={styles.contacts__policy_link}
          href={`${data?.policy?.url}` || '#'}
        >
          {data?.policy?.text}
        </Link>
        {', '}
        <Link
          className={styles.contacts__policy_link}
          href={`${data?.disclaimer?.url}` || '#'}
        >
          {data?.disclaimer?.text}
        </Link>
        {' and '}
        <Link
          className={styles.contacts__policy_link}
          href={`${data?.cookie?.url}` || '#'}
        >
          {data?.cookie?.text}
        </Link>
      </div>
    </form>
  );
};

export default EmailForm;
