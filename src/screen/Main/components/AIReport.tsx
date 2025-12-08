import styles from './AIReport.module.css';
import Button from '../../../components/Button/Button';
import {
  useAcceptRecommendation,
  useGetRecommendation,
} from '../hooks/queries';
import type { GetTaskResponse } from '../../../apis/main';

interface AIReportProps {
  tasks: GetTaskResponse[];
}

export default function AIReport({ tasks }: AIReportProps) {
  const {
    data: recommendation,
    refetch: refetchGetRecommendation,
    isFetching,
    isLoading,
  } = useGetRecommendation();
  const { mutate: acceptRecommendation } = useAcceptRecommendation();

  const task = recommendation?.recommended_tasks;

  return (
    <div className={styles.wrapper}>
      <section className={styles.sectionWrapper}>
        {!recommendation || task?.length === 0 ? (
          <div className={styles.title}>
            하단 버튼을 눌러 추천 투두를 생성해주세요.
          </div>
        ) : (
          <>
            <h1 className={styles.title}>
              {task?.[0]?.name} · {recommendation?.date} – {task?.[0]?.due_date}
            </h1>
            <p className={styles.description}>{task?.[0]?.description}</p>
            <div className={styles.buttonContainer}>
              <Button
                onClick={() => {
                  const orderedIds = tasks?.map((t) => t.id) ?? [];
                  console.log(orderedIds);

                  acceptRecommendation(orderedIds);
                }}
              >
                Accept
              </Button>
              <Button
                variant="secondary"
                onClick={() => refetchGetRecommendation()}
                disabled={isFetching}
              >
                Skip
              </Button>
            </div>
          </>
        )}
      </section>
      <Button
        style={{ height: '35px', fontSize: '14px' }}
        onClick={() => refetchGetRecommendation()}
        disabled={isFetching || isLoading}
        className={isFetching || isLoading ? styles.loading : undefined}
      >
        Generate AI Todo
      </Button>
    </div>
  );
}
