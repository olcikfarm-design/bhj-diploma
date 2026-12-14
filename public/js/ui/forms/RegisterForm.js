/**
 * Класс RegisterForm управляет формой
 * регистрации
 * */
class RegisterForm extends AsyncForm {
  /**
   * Производит регистрацию с помощью User.register
   * После успешной регистрации устанавливает
   * состояние App.setState( 'user-logged' )
   * и закрывает окно, в котором находится форма
   * */
  onSubmit(data) {
    User.register(data, (err, response) => {
      // Разблокируем кнопку отправки
      const submitButton = this.element.querySelector('button[type="submit"]');
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.classList.remove('btn-disabled');
      }
      
      if (err) {
        // Если произошла ошибка, показываем её в консоли
        console.error('Ошибка регистрации:', err);
        return;
      }
      
      if (response && response.success) {
        // Сбрасываем форму (очищаем все поля)
        this.element.reset();
        
        // Устанавливаем состояние приложения в 'user-logged'
        App.setState('user-logged');
        
        // Закрываем модальное окно, в котором находится форма
        const registerModal = App.getModal('register');
        if (registerModal) {
          registerModal.close();
        }
      } else {
        // Если сервер вернул ошибку (например, email уже занят)
        console.error('Ошибка регистрации:', response && response.error);
      }
    });
  }
}