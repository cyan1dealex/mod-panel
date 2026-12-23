import { Header } from '@/widgets/Header';
import { Sidebar } from '@/widgets/Sidebar';
import { PostCard, mockPosts } from '@/entities/post';

import styles from './App.module.css';

function App() {
  return (
    <div className={styles.layout}>
      <Header />
      <Sidebar />
      <main className={styles.content}>
        <div className={styles.postsList}>
          {mockPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
