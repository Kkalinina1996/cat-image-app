import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import styles from './styles.module.css';

// API для случайных изображений кошек
const CAT_API_URL = "https://api.thecatapi.com/v1/images/search";

function CatImage() {
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Функция для загрузки изображения, обернутая в useCallback
  const fetchCatImage = useCallback(async () => {
    setLoading(true);
    setError(null);
    setImageUrl(''); // Очистить старое изображение

    try {
      const response = await axios.get(CAT_API_URL);
      
      // API возвращает массив, берем первый элемент
      if (response.data && response.data.length > 0) {
        setImageUrl(response.data[0].url);
      } else {
        setError("Не удалось получить изображение кошки.");
      }
    } catch (err) {
      console.error("Ошибка при получении данных:", err);
      setError("Ошибка сети или сервера. Попробуйте снова.");
    } finally {
      // Использование небольшой задержки для лучшего визуального эффекта загрузки
      setTimeout(() => setLoading(false), 500); 
    }
  }, []); 

  // Загрузка изображения при монтировании компонента (useEffect)
  useEffect(() => {
    fetchCatImage();
  }, [fetchCatImage]); // Зависимость от fetchCatImage, который является стабильным благодаря useCallback

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Случайный Котик!</h2>
      
      {/* Отображение статусов */}
      {loading && <p className={styles.loading}>Загрузка милого котика...</p>}
      {error && <p className={styles.error}>Ошибка: {error}</p>}

      {/* Отображение изображения */}
      {!loading && imageUrl && (
        <img 
          src={imageUrl} 
          alt="Случайная кошка" 
          className={styles.image}
          // Обработка ошибки загрузки изображения
          onError={(e) => {
            e.target.onerror = null; 
            e.target.src = "https://placehold.co/400x300/f0f0f0/666?text=Image+Error";
            setError("Не удалось загрузить изображение. См. плейсхолдер.");
          }}
        />
      )}

      {/* Кнопка для загрузки нового изображения */}
      <button 
        onClick={fetchCatImage} 
        disabled={loading}
        className={styles.button}
      >
        {loading ? 'Загружаю...' : 'Загрузить Нового Котика'}
      </button>
    </div>
  );
}

export default CatImage;