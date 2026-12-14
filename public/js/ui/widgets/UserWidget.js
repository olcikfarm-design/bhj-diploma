/**
 * Класс UserWidget управляет блоком отображения
 * информации о пользователе в боковой колонке
 * */
class UserWidget {
  /**
   * Устанавливает полученный элемент в свойство element.
   * Если переданный элемент не существует,
   * необходимо выкинуть ошибку.
   * */
  constructor(element) {
    if (!element) {
      throw new Error('Не передан элемент виджета пользователя');
    }
    
    this.element = element;
    this.update();
  }

  /**
   * Обновляет данные пользователя.
   * Если пользователь авторизован, устанавливает его имя
   * в элемент .user-name.
   * Если не авторизован, устанавливает текст "Гость".
   * */
  update() {
    const user = User.current();
    const nameElement = this.element.querySelector('.user-name');
    
    if (user && nameElement) {
      // Если пользователь есть, показываем его имя
      nameElement.textContent = user.name;
    } else if (nameElement) {
      // Если пользователь не авторизован, пишем "Гость"
      nameElement.textContent = 'Гость';
    }
  }
}