import useModalStore from '@/store/useVideoModalStore';
import styles from './Modal.module.scss';


const ModalVideo = () => {
  const { isOpen, videoUrl, closeModal } = useModalStore();

  if (!isOpen) return null;

  return (
    <div className={styles.modal} onClick={closeModal}>
      <div className={styles.modal__contentVideo} onClick={(e) => e.stopPropagation()}>
        <button onClick={closeModal} className={styles.modal__closeVideo}>
          <img src="/close-modal.svg" alt="icon" />
        </button>
        <video controls autoPlay className={styles.video}>
          <source src={videoUrl} type="video/mp4" />
          Ваш браузер не поддерживает видео.
        </video>
      </div>
    </div>
  );
};

export default ModalVideo;
