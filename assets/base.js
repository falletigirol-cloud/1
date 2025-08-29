class Tabs {
  constructor(container) {
    this.container = container;
    if (!this.container) return;

    this.tabLinks = this.container.querySelectorAll('.tablinks');
    this.tabContent = this.container.parentElement.querySelectorAll('.tabcontent');

    this.tabLinks.forEach(link => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        this.openTab(event);
      });
    });

    const defaultOpen = this.container.querySelector('#defaultOpen');
    if (defaultOpen) {
      defaultOpen.click();
    }
  }

  openTab(event) {
    const tabName = event.currentTarget.dataset.tab;

    this.tabContent.forEach(content => {
      content.style.display = 'none';
    });

    this.tabLinks.forEach(link => {
      link.classList.remove('active');
    });

    const tabToOpen = this.container.parentElement.querySelector(`#${tabName}`);
    if (tabToOpen) {
      tabToOpen.style.display = 'block';
    }
    event.currentTarget.classList.add('active');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const tabContainers = document.querySelectorAll('.product-tabs .tab');
  tabContainers.forEach(container => {
    new Tabs(container);
  });
});
