'use client';
import React from 'react';
import IconBtn from './IconBtn';
import IconArrow from './IconArrow';
import useModalStore from '@/store/useModalStore';

const Button = ({
  text,
  description,
  iconType,
  className,
  source,
  program,
  location,
  events,
  tag,
  href,
}) => {
  const openModal = useModalStore((state) => state.openModal);
  let icon;

  switch (iconType) {
    case 'star':
      icon = <IconBtn />;
      break;
    case 'arrow':
      icon = <IconArrow />;
      break;
    default:
      icon = null;
      break;
  }

  return tag === 'a' ? (
    <a href={href} className={`${className} btn`}>
      <div>
        {text}
        {description && <span>{description}</span>}
      </div>
      <strong>{icon}</strong>
    </a>
  ) : (
    <button
      onClick={() =>
        openModal({
          source: source || null,
          program: program || null,
          location: location || null,
          events: events || null,
        })
      }
      type="button"
      className={`${className} btn`}
    >
      <div>
        {text}
        {description && <span>{description}</span>}
      </div>
      <strong>{icon}</strong>
    </button>
  );
};

export default Button;
