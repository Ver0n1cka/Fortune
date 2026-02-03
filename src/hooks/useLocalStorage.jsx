import { useState, useEffect } from "react";

// function useLocalStorage(key, initialValue){
//     const [storedValue, setStoredValue] = useState(() => {
//         try{
//             const item = window.localStorage.getItem(key);
//             return item?JSON.parse(item) : initialValue;
//         } catch (error){
//             console.error('Ошибка чтения из LocalStorage:', error);
//             return initialValue
//         }
//     });

//     useEffect(() => {
//         try{
//             window.localStorage.setItem(key, JSON.stringify(storedValue));
//         }catch(error){
//             console.error('Ошибка записи в LocalStorage:', error)
//         }
//     }, [key, storedValue]);

//     return[storedValue, setStoredValue]
// }

function useLocalStorage(key, initialValue){
  const [value, setValue] = useState(() => {
    try {
        const item = window.localStorage.getItem(key);
        return item?JSON.parse(item) : initialValue;
      // Пытаемся прочитать из localStorage
          // Если там что-то есть - парсим JSON
      // Если нет - используем initialValue
    } catch (error) {
      // Если ошибка (например, поврежденные данные)
      console.error(error);
    }
  });
  // 3. СИНХРОНИЗАЦИЯ С LOCALSTORAGE
  useEffect(() => {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
      // При каждом изменении value сохраняем в localStorage
    } catch (error) {
      console.error(error);
    }
  }, [key, value]); // Срабатывает при изменении key или value
  // 4. ВОЗВРАЩАЕМ [значение, функция_обновления]
  return[value, setValue] ;
}

export default useLocalStorage