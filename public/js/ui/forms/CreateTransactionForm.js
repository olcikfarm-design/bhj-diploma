/**
 * Класс CreateTransactionForm управляет формой
 * создания новой транзакции
 * */
class CreateTransactionForm extends AsyncForm {
  /**
   * Вызывает родительский конструктор и
   * метод renderAccountsList
   * */
  constructor(element) {
    super(element);
    this.renderAccountsList();
  }

  /**
   * Получает список счетов с помощью Account.list
   * Обновляет в форме всплывающего окна выпадающий список
   * */
  renderAccountsList() {
    const accountSelect = this.element.querySelector('[name="account_id"]');
    if (!accountSelect) return;

    Account.list(null, (err, response) => {
      if (err) {
        console.error('Ошибка получения счетов:', err);
        return;
      }
      
      const accounts = response.data || response;
      
      if (accounts && Array.isArray(accounts)) {
        accountSelect.innerHTML = '';
        accounts.forEach(account => {
          const option = document.createElement('option');
          option.value = account.id;
          option.textContent = account.name;
          accountSelect.appendChild(option);
        });
      }
    });
  }

  /**
   * Создаёт новую транзакцию (доход или расход)
   * с помощью Transaction.create. По успешному результату
   * вызывает App.update(), сбрасывает форму и закрывает окно,
   * в котором находится форма
   * */
  onSubmit(data) {
    Transaction.create(data, (err, response) => {
      const submitButton = this.element.querySelector('button[type="submit"]');
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.classList.remove('btn-disabled');
      }

      if (err) {
        console.error('Ошибка создания транзакции:', err);
        return;
      }

      if (response && response.success) {
        this.element.reset();
        
        const modalElement = this.element.closest('.modal');
        if (modalElement) {
          const modalId = modalElement.dataset.modalId;
          const modal = App.getModal(modalId);
          if (modal) modal.close();
        }
        
        App.update();
      } else {
        console.error('Ошибка создания транзакции:', response && response.error);
      }
    });
  }
}