/**
 * Класс TransactionsPage управляет
 * страницей отображения доходов и
 * расходов конкретного счёта
 * */
class TransactionsPage {
  constructor(element) {
    if (!element) {
      throw new Error('Не передан элемент страницы транзакций');
    }
    
    this.element = element;
    this.registerEvents();
  }

  update() {
    const accountId = this.element.dataset.accountId;
    if (accountId) {
      this.render({ account_id: accountId });
    }
  }

  registerEvents() {
    this.element.addEventListener('click', (e) => {
      const removeTransactionButton = e.target.closest('.transaction__remove');
      if (removeTransactionButton) {
        const transactionId = removeTransactionButton.dataset.transactionId;
        this.removeTransaction(transactionId);
        return;
      }

      const removeAccountButton = e.target.closest('.remove-account');
      if (removeAccountButton) {
        this.removeAccount();
        return;
      }
    });
  }

  removeAccount() {
    const accountId = this.element.dataset.accountId;
    
    if (!confirm('Вы действительно хотите удалить счёт?')) {
      return;
    }

    Account.remove({ id: accountId }, (err, response) => {
      if (err) {
        console.error('Ошибка удаления счёта:', err);
        return;
      }

      if (response && response.success) {
        this.clear();
        App.update();
      }
    });
  }

  removeTransaction(id) {
    if (!confirm('Вы действительно хотите удалить транзакцию?')) {
      return;
    }

    Transaction.remove({ id: id }, (err, response) => {
      if (err) {
        console.error('Ошибка удаления транзакции:', err);
        return;
      }

      if (response && response.success) {
        this.update();
        App.update();
      }
    });
  }

  render(options) {
    const accountId = options.account_id;

    if (accountId) {
      this.element.dataset.accountId = accountId;
    }

    Account.get(accountId, (err, response) => {
      if (err) {
        console.error('Ошибка получения счёта:', err);
        return;
      }
      if (response && response.success && response.data) {
        this.renderTitle(response.data.name);
      }
    });

    Transaction.list({ account_id: accountId }, (err, response) => {
      if (err) {
        console.error('Ошибка получения транзакций:', err);
        return;
      }

      if (response && response.success && response.data) {
        this.renderTransactions(response.data);
      }
    });
  }

  clear() {
    this.renderTransactions([]);
    this.renderTitle('Название счёта');
    delete this.element.dataset.accountId;
  }

  renderTitle(name) {
    const titleElement = this.element.querySelector('.content-title');
    if (titleElement) {
      titleElement.textContent = name;
    }
  }

  formatDate(date) {
    if (!date) return 'Дата не указана';
    
    const months = [
      'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
      'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
    ];

    try {
      if (typeof date === 'string' && date.includes(' ')) {
        const [datePart, timePart] = date.split(' ');
        const [year, month, day] = datePart.split('-');
        const [hours, minutes] = timePart.split(':');
        return `${parseInt(day)} ${months[parseInt(month) - 1]} ${year} г. в ${hours}:${minutes}`;
      }
      
      const d = new Date(date);
      if (!isNaN(d.getTime())) {
        const day = d.getDate();
        const month = months[d.getMonth()];
        const year = d.getFullYear();
        const hours = String(d.getHours()).padStart(2, '0');
        const minutes = String(d.getMinutes()).padStart(2, '0');
        return `${day} ${month} ${year} г. в ${hours}:${minutes}`;
      }
      
      return String(date);
    } catch (e) {
      return String(date);
    }
  }

  /**
   * КРАСИВЫЙ HTML С ИСПОЛЬЗОВАНИЕМ КЛАССОВ BOOTSTRAP И ADMINLTE
   */
  getTransactionHTML(item) {
    const formattedDate = this.formatDate(item.created_at);
    const typeLabel = item.type === 'income' ? 'Доход' : 'Расход';
    const name = item.name || 'Без названия';
    const sum = item.sum || 0;

    // Определяем цвета и иконки в зависимости от типа транзакции
    const isIncome = item.type === 'income';
    const iconClass = isIncome ? 'fa-arrow-up text-green' : 'fa-arrow-down text-red';
    const labelClass = isIncome ? 'label-success' : 'label-danger';

    return `
      <div class="box box-solid" style="margin-bottom: 10px;">
        <div class="box-header with-border">
          <h3 class="box-title">
            <i class="fa ${iconClass}"></i>
            ${name}
            <small class="text-muted" style="margin-left: 10px; font-size: 12px;">${formattedDate}</small>
          </h3>
          <div class="box-tools pull-right">
            <span class="label ${labelClass}" style="font-size: 14px; margin-right: 10px; padding: 5px 10px;">
              ${sum} ₽
            </span>
            <button class="btn btn-danger btn-xs transaction__remove" data-transaction-id="${item.id}">
              <i class="fa fa-trash"></i> Удалить
            </button>
          </div>
        </div>
      </div>
    `;
  }

  renderTransactions(data) {
    const container = this.element.querySelector('.transactions-list') || this.element.querySelector('.content');
    
    if (!container) {
      return;
    }

    container.innerHTML = '';

    if (!data || data.length === 0) {
      container.innerHTML = '<div class="callout callout-info"><h4>Нет транзакций</h4><p>Создайте первый доход или расход, чтобы увидеть его здесь.</p></div>';
      return;
    }

    const html = data.map(item => this.getTransactionHTML(item)).join('');
    container.innerHTML = html;
  }
}