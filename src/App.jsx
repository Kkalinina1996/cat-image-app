import React from 'react';
import CatImage from './components/CatImage/CatImage.jsx'; 
import styles from './app.css'; 

function App() {
  return (
    <div className={styles.appContainer}>
      <header className={styles.appHeader}>
        <h1>Добро пожаловать в Cat Finder!</h1>
        <p>Найди себе нового любимого котика.</p>
      </header>
      
      <main className={styles.mainContent}>
        <CatImage />
      </main>
      
      <footer className={styles.appFooter}>
        <p>© 2025 Cat API Integration. Данные предоставлены TheCatAPI.</p>
      </footer>
    </div>
  );
}

export default App;