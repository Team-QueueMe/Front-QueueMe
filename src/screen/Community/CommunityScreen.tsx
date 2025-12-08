import { useRef, useState, useEffect } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';

import { getCommunity } from '../../apis';
import ProgressCard from './components/ProgressCard';
import Input from '../../components/Input/Input';
import styles from './CommunityScreen.module.css';
import { usePostCommunity } from './hooks/queries';

interface CommunityItem {
  post_id: number;
  user_name: string;
  daily_progress_percentage: number;
  message: string;
}

export default function CommunityScreen() {
  const [input, setInput] = useState('');
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const { mutate: postCommunity } = usePostCommunity();
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ['community'],
      queryFn: getCommunity,
      initialPageParam: 0,
      getNextPageParam: (lastPage) => lastPage.nextSkip,
    });

  useEffect(() => {
    if (!loadMoreRef.current) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage) {
        fetchNextPage();
      }
    });
    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage]);

  return (
    <div className={styles.communityContainer}>
      <p className={styles.title}>Community</p>
      <div className={styles.cardContainer}>
        {data?.pages.map((page) =>
          page.items.map((u: CommunityItem) => (
            <ProgressCard
              key={u.post_id}
              user={u.user_name}
              progress={u.daily_progress_percentage}
              comment={u.message}
            />
          )),
        )}
        <div ref={loadMoreRef} style={{ height: 40 }} />
        {isFetchingNextPage && <p>Loading more…</p>}
      </div>
      <Input
        placeholder={'오늘의 한마디를 적어주세요'}
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
        }}
        onKeyDown={async (e) => {
          if (e.key === 'Enter') {
            postCommunity(input);
            setInput('');
          }
        }}
        className={styles.input}
      />
    </div>
  );
}
