/**
 * Класс Entity - базовый для взаимодействия с сервером.
 * Имеет свойство URL, равное пустой строке.
 * */
class Entity {
  static URL = '';

  /**
   * Запрашивает с сервера список данных.
   * Это могут быть счета или доходы/расходы
   * (в зависимости от того, что наследуется от Entity)
   * */
  static list(data, callback) {
    let url = this.URL;
    
    // Если для GET-запроса переданы данные (например, account_id), 
    // мы должны превратить их в query-параметры строки запроса (?account_id=123)
    if (data) {
      const queryParams = new URLSearchParams(data).toString();
      if (queryParams) {
        url += `?${queryParams}`;
      }
    }

    createRequest({
      url: url,
      method: 'GET',
      onLoad: (response) => callback(null, response),
      onError: (error) => callback(error)
    });
  }

  /**
   * Создаёт счёт или доход/расход с помощью запроса
   * на сервер. (в зависимости от того, что наследуется от Entity)
   * */
  static create(data, callback) {
    createRequest({
      url: this.URL,
      method: 'PUT', // В API этого диплома для создания новых записей обычно используется метод PUT
      data: data,
      onLoad: (response) => callback(null, response),
      onError: (error) => callback(error)
    });
  }

  /**
   * Удаляет информацию о счёте или доходе/расходе
   * (в зависимости от того, что наследуется от Entity)
   * */
  static remove(data, callback) {
    createRequest({
      url: this.URL,
      method: 'DELETE',
      data: data,
      onLoad: (response) => callback(null, response),
      onError: (error) => callback(error)
    });
  }
}