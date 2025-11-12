import styles from './AIReport.module.css';
import Button from '../../../components/Button/Button';

export default function AIReport() {
  return (
    <div className={styles.wrapper}>
      <section className={styles.sectionWrapper}>
        <h1 className={styles.title}>Write Report · 09:00 – 10:00</h1>
        <p className={styles.description}>
          AI reasoning: Morning focus levels are highest, making it ideal for
          deep work.
        </p>
        <div className={styles.buttonContainer}>
          <Button>Accept</Button>
          <Button variant="secondary">Skip</Button>
        </div>
      </section>
      <Button style={{ height: '35px', fontSize: '14px' }}>
        Generate AI Todo
      </Button>
    </div>
  );
}
