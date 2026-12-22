import styles from './AuthTabs.module.css';

export type AuthTab = 'login' | 'register';

interface AuthTabsProps {
  activeTab: AuthTab;
  onChange: (tab: AuthTab) => void;
}

export const AuthTabs = ({ activeTab, onChange }: AuthTabsProps) => (
  <div className={styles.tabs} role="tablist" aria-label="Авторизація або реєстрація">
    <button
      type="button"
      role="tab"
      aria-selected={activeTab === 'login'}
      className={`${styles.tab} ${activeTab === 'login' ? styles.active : ''}`}
      onClick={() => onChange('login')}
    >
      Авторизація
    </button>
    <button
      type="button"
      role="tab"
      aria-selected={activeTab === 'register'}
      className={`${styles.tab} ${activeTab === 'register' ? styles.active : ''}`}
      onClick={() => onChange('register')}
    >
      Реєстрація
    </button>
  </div>
);
