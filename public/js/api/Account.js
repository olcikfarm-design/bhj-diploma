/**
 * Класс Account наследуется от Entity.
 * Управляет счетами пользователя.
 * Имеет свойство URL со значением '/account'
 * */
class Account extends Entity {
  static URL = '/account';

  /**
   * Получает информацию о счёте по его ID
   * */
  static get(id = '', callback) {
    createRequest({
      url: `${this.URL}?id=${id}`,
      method: 'GET',
      onLoad: (response) => callback(null, response),
      onError: (error) => callback(error)
    });
  }
}