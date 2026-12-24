import { useState } from 'react';
import styles from './AuthForm.module.css';

interface CheckEmailProps {
  email: string;
  onResend: (email: string) => Promise<void> | void;
  onBack?: () => void;
}

export const CheckEmail = ({ email, onResend, onBack }: CheckEmailProps) => {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');

  const handleResend = async () => {
    setIsSending(true);
    setStatus('idle');
    try {
      await onResend(email);
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className={styles.stack}>
      <h2 className={styles.title}>Перевірте пошту</h2>
      <p className={styles.text}>
        Ми надіслали лист для підтвердження на <strong>{email}</strong>.
      </p>
      <p className={styles.text}>Посилання дійсне 30 хвилин.</p>

      {status === 'sent' && (
        <p className={styles.success}>Лист надіслано ще раз.</p>
      )}
      {status === 'error' && (
        <p className={styles.error}>Не вдалося надіслати лист. Спробуйте ще раз.</p>
      )}

      <button
        type="button"
        className={styles.btnPrimary}
        onClick={handleResend}
        disabled={isSending}
      >
        {isSending ? 'Надсилаємо...' : 'Надіслати ще раз'}
      </button>

      {onBack && (
        <button
          type="button"
          className={styles.btnSecondary}
          onClick={onBack}
          disabled={isSending}
        >
          Назад
        </button>
      )}
    </div>
  );
};
