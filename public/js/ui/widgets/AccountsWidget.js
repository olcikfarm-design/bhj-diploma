/**
 * Класс AccountsWidget управляет блоком
 * отображения счетов в боковой колонке
 * */
class AccountsWidget {
  /**
   * Устанавливает текущий элемент в свойство element
   * Регистрирует обработчики событий с помощью
   * AccountsWidget.registerEvents()
   * Вызывает AccountsWidget.update() для получения
   * списка счетов и последующего отображения
   * Если переданный элемент не существует,
   * необходимо выкинуть ошибку.
   * */
  constructor(element) {
    if (!element) {
      throw new Error('Не передан элемент виджета счетов');
    }
    
    this.element = element;
    this.registerEvents();
    this.update();
  }

  /**
   * При нажатии на .create-account открывает окно
   * #modal-new-account для создания нового счёта
   * При нажатии на один из существующих счетов
   * (которые отображены в боковой колонке),
   * вызывает AccountsWidget.onSelectAccount()
   * */
  registerEvents() {
    // Обработчик клика на кнопку создания счёта
    const createButton = this.element.querySelector('.create-account');
    if (createButton) {
      createButton.addEventListener('click', () => {
        const createAccountModal = App.getModal('createAccount');
        if (createAccountModal) {
          createAccountModal.open();
        }
      });
    }

    // Используем делегирование событий для обработки кликов на счета
    this.element.addEventListener('click', (e) => {
      const accountElement = e.target.closest('.account');
      
      if (accountElement) {
        this.onSelectAccount(accountElement);
      }
    });
  }

  /**
   * Метод доступен только авторизованным пользователям
   * (User.current()).
   * Если пользователь авторизован, необходимо
   * получить список счетов через Account.list(). При
   * успешном ответе необходимо очистить список ранее
   * отображённых счетов через AccountsWidget.clear().
   * Отображает список полученных счетов с помощью
   * метода renderItems()
   * */
  update() {
    // Проверяем, авторизован ли пользователь
    const currentUser = User.current();
    
    if (!currentUser) {
      return;
    }

    // Получаем список счетов с сервера
    Account.list(null, (err, response) => {
      if (err) {
        console.error('Ошибка получения счетов:', err);
        return;
      }

      if (response && response.success && response.data) {
        // Очищаем список ранее отображённых счетов
        this.clear();
        
        // Отображаем полученные счета
        this.renderItems(response.data);
      }
    });
  }

  /**
   * Очищает список ранее отображённых счетов.
   * Для этого необходимо удалять все элементы .account
   * в боковой колонке
   * */
  clear() {
    const accounts = this.element.querySelectorAll('.account');
    accounts.forEach(account => account.remove());
  }

  /**
   * Срабатывает в момент выбора счёта
   * Устанавливает текущему выбранному элементу счёта
   * класс .active. Удаляет ранее выбранному элементу
   * счёта класс .active.
   * Вызывает App.showPage( 'transactions', { account_id: id_счёта });
   * */
  onSelectAccount(element) {
    // Находим ранее активный элемент и удаляем у него класс .active
    const activeAccount = this.element.querySelector('.account.active');
    if (activeAccount) {
      activeAccount.classList.remove('active');
    }

    // Добавляем класс .active к выбранному элементу
    element.classList.add('active');

    // Получаем ID счёта из data-атрибута
    const accountId = element.dataset.accountId;

    // Показываем страницу транзакций для выбранного счёта
    App.showPage('transactions', { account_id: accountId });
  }

  /**
   * Возвращает HTML-код счёта для последующего
   * отображения в боковой колонке.
   * item - объект с данными о счёте
   * */
  getAccountHTML(item) {
    return `
      <li class="account" data-account-id="${item.id}">
        <a href="#">
          <span>${item.name}</span>
        </a>
      </li>
    `;
  }

  /**
   * Получает массив с информацией о счетах.
   * Отображает полученный с помощью метода
   * AccountsWidget.getAccountHTML HTML-код элемента
   * и добавляет его внутрь элемента виджета
   * */
  renderItems(data) {
    data.forEach(item => {
      this.element.insertAdjacentHTML('beforeend', this.getAccountHTML(item));
    });
  }
}