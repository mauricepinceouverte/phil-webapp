const button = document.querySelector('#hello-button');
const message = document.querySelector('#hello-message');

if (button instanceof HTMLButtonElement && message instanceof HTMLElement) {
  button.addEventListener('click', () => {
    message.textContent = 'Thanks for stopping by — this page is ready for GitHub Pages.';
  });
}
