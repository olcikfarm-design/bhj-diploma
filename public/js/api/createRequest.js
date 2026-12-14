/**
 * Основная функция для совершения запросов
 * на сервер.
 * */
const createRequest = (options = {}) => {
  // Деструктурируем объект options, задавая метод GET по умолчанию
  const { url, method = 'GET', data, onLoad, onError } = options;

  // 1. Создаем новый объект XMLHttpRequest
  const xhr = new XMLHttpRequest();

  // 2. Инициализируем запрос: метод и URL
  xhr.open(method, url);

  // 3. Указываем серверу, что мы отправляем данные в формате JSON
  xhr.setRequestHeader('Content-Type', 'application/json');

  // 4. Обработчик успешного завершения запроса
  xhr.onload = function() {
    // Проверяем, что статус ответа находится в диапазоне успешных (2xx)
    if (xhr.status >= 200 && xhr.status < 300) {
      try {
        // Пытаемся распарсить ответ сервера из JSON в JavaScript-объект
        const response = JSON.parse(xhr.responseText);
        // Если запрос успешен, вызываем коллбек onLoad и передаем ему данные
        if (onLoad) {
          onLoad(response);
        }
      } catch (error) {
        // Если JSON невалидный, ловим ошибку и передаем в onError
        if (onError) {
          onError(error);
        }
      }
    } else {
      // Если статус ошибки (например, 400, 404, 500), вызываем onError
      if (onError) {
        onError(new Error(`Ошибка статуса: ${xhr.status}`));
      }
    }
  };

  // 5. Обработчик сетевых ошибок (например, нет интернета или сервер недоступен)
  xhr.onerror = function() {
    if (onError) {
      onError(new Error('Ошибка сети'));
    }
  };

  // 6. Отправляем запрос
  if (data) {
    // Если есть данные (для POST, PUT и т.д.), преобразуем их в JSON-строку
    xhr.send(JSON.stringify(data));
  } else {
    // Если данных нет (например, для GET), отправляем пустой запрос
    xhr.send();
  }
};