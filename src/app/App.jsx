import Header from "@/widgets/Header/ui/Header";
import Sidebar from "@/widgets/Sidebar/ui/Sidebar";

import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.layout}>
      <Header/>
      <Sidebar />
      <main className={styles.content}>
        Some content...
      </main>
    </div>
  );
}

export default App;
