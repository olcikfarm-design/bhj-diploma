/**
 * Класс Sidebar отвечает за работу боковой колонки:
 * кнопки скрытия/показа колонки в мобильной версии сайта
 * и за кнопки меню
 * */
class Sidebar {
  static init() {
    this.initAuthLinks();
    this.initToggleButton();
  }

  static initToggleButton() {
    const toggleButton = document.querySelector('.sidebar-toggle');
    if (toggleButton) {
      toggleButton.addEventListener('click', () => {
        document.body.classList.toggle('sidebar-open');
        document.body.classList.toggle('sidebar-collapse');
      });
    }
  }

  static initAuthLinks() {
    document.body.addEventListener('click', (e) => {
      const loginLink = e.target.closest('.menu-item_login a');
      const registerLink = e.target.closest('.menu-item_register a');
      const logoutLink = e.target.closest('.menu-item_logout a');

      if (loginLink) {
        e.preventDefault();
        const modal = App.getModal('login');
        if (modal) modal.open();
      } else if (registerLink) {
        e.preventDefault();
        const modal = App.getModal('register');
        if (modal) modal.open();
      } else if (logoutLink) {
        e.preventDefault();
        User.logout((err, response) => {
          if (!err) {
            App.setState('init');
          }
        });
      }
    });
  }
}