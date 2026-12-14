/**
 * Класс TransactionsWidget отвечает за
 * открытие всплывающих окон для
 * создания нового дохода или расхода
 * */
class TransactionsWidget {
  constructor(element) {
    if (!element) {
      throw new Error('Не передан элемент виджета транзакций');
    }
    this.element = element;
    this.registerEvents();
  }

  registerEvents() {
    const incomeButton = this.element.querySelector('.create-income-button');
    if (incomeButton) {
      incomeButton.addEventListener('click', () => {
        const modal = App.getModal('newIncome');
        if (modal) modal.open();
      });
    }

    const expenseButton = this.element.querySelector('.create-expense-button');
    if (expenseButton) {
      expenseButton.addEventListener('click', () => {
        const modal = App.getModal('newExpense');
        if (modal) modal.open();
      });
    }
  }
}