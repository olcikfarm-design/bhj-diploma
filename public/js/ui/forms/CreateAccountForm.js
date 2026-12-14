/**
 * Класс CreateAccountForm управляет формой
 * создания нового счёта
 * */
class CreateAccountForm extends AsyncForm {
  /**
   * Создаёт счёт с помощью Account.create и закрывает
   * окно в случае успеха, а также вызывает App.update()
   * и сбрасывает форму
   * */
  onSubmit(data) {
    Account.create(data, (err, response) => {
      // Разблокируем кнопку отправки
      const submitButton = this.element.querySelector('button[type="submit"]');
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.classList.remove('btn-disabled');
      }
      
      if (err) {
        // Если произошла ошибка, показываем её в консоли
        console.error('Ошибка создания счёта:', err);
        return;
      }
      
      if (response && response.success) {
        // Сбрасываем форму (очищаем все поля)
        this.element.reset();
        
        // Закрываем модальное окно, в котором находится форма
        const createAccountModal = App.getModal('createAccount');
        if (createAccountModal) {
          createAccountModal.close();
        }
        
        // Обновляем интерфейс (перерисовываем список счетов)
        App.update();
      } else {
        // Если сервер вернул ошибку
        console.error('Ошибка создания счёта:', response && response.error);
      }
    });
  }
}