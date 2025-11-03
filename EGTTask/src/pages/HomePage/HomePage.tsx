import styles from './HomePage.module.css'
import UserList from '../../components/UserList/UserList';

export default function HomePage() {
  return (
    <div className={styles.main}>
      <UserList />
    </div>
  );
}
