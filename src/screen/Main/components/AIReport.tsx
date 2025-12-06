import styles from './AIReport.module.css';
import Button from '../../../components/Button/Button';
import {
  useAcceptRecommendation,
  useGetRecommendation,
  usePostRecommendation,
} from '../hooks/queries';

export default function AIReport() {
  const { data: recommendation } = useGetRecommendation();
  const { mutate: postRecommendation } = usePostRecommendation();
  const { mutate: acceptRecommendation } = useAcceptRecommendation();

  const task = recommendation?.recommended_tasks;

  return (
    <div className={styles.wrapper}>
      <section className={styles.sectionWrapper}>
        <h1 className={styles.title}>
          {task?.[0]?.name} · {recommendation?.date} – {task?.[0]?.due_date}
        </h1>
        <p className={styles.description}>{task?.[0]?.description}</p>
        <div className={styles.buttonContainer}>
          <Button onClick={() => acceptRecommendation()}>Accept</Button>
          <Button variant="secondary" onClick={() => postRecommendation()}>
            Skip
          </Button>
        </div>
      </section>
      <Button
        style={{ height: '35px', fontSize: '14px' }}
        onClick={() => postRecommendation()}
      >
        Generate AI Todo
      </Button>
    </div>
  );
}
