/**
 * Класс User управляет авторизацией, выходом и
 * регистрацией пользователя из приложения.
 * Имеет свойство URL, равное '/user'.
 * */
class User {
  static URL = '/user';

  /**
   * Устанавливает текущего пользователя в
   * локальном хранилище.
   * */
  static setCurrent(user) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  /**
   * Удаляет информацию об авторизованном
   * пользователе из локального хранилища.
   * */
  static unsetCurrent() {
    localStorage.removeItem('user');
  }

  /**
   * Возвращает текущего авторизованного пользователя
   * из локального хранилища.
   * */
  static current() {
    const raw = localStorage.getItem('user');
    // Если пользователь не авторизован, вернётся null
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  /**
   * Получает информацию о текущем
   * авторизованном пользователе с сервера.
   * */
  static fetch(callback) {
    createRequest({
      url: this.URL + '/current',
      method: 'GET',
      onLoad: (response) => {
        if (response && response.user) {
          this.setCurrent(response.user);
          callback(null, response);
        } else {
          // Если сервер не вернул пользователя — значит, сессия истекла
          this.unsetCurrent();
          callback(new Error('Пользователь не авторизован'));
        }
      },
      onError: (error) => callback(error)
    });
  }

  /**
   * Производит попытку авторизации.
   * После успешной авторизации необходимо
   * сохранить пользователя через метод User.setCurrent.
   * */
  static login(data, callback) {
    createRequest({
      url: this.URL + '/login',
      method: 'POST',
      data: data,
      onLoad: (response) => {
        if (response && response.user) {
          this.setCurrent(response.user);
        }
        callback(null, response);
      },
      onError: (error) => callback(error)
    });
  }

  /**
   * Производит попытку регистрации пользователя.
   * После успешной регистрации необходимо
   * сохранить пользователя через метод User.setCurrent.
   * */
  static register(data, callback) {
    createRequest({
      url: this.URL + '/register',
      method: 'POST',
      data: data,
      onLoad: (response) => {
        if (response && response.user) {
          this.setCurrent(response.user);
        }
        callback(null, response);
      },
      onError: (error) => callback(error)
    });
  }

  /**
   * Производит выход из приложения. После успешного
   * выхода необходимо вызвать метод User.unsetCurrent.
   * */
  static logout(callback) {
    createRequest({
      url: this.URL + '/logout',
      method: 'POST',
      onLoad: (response) => {
        this.unsetCurrent();
        callback(null, response);
      },
      onError: (error) => callback(error)
    });
  }
}