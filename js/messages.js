import {isEscapeKey} from './util.js';

const showLoadError = () => {
  const errorElement = document.createElement('p');

  errorElement.classList.add('load-error');
  errorElement.setAttribute('role', 'alert');
  errorElement.textContent =
    'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

  document.body.append(errorElement);
};

const showMessage = (type) => {
  const template = document.querySelector(`#${type}`);
  const message = template.content
    .querySelector(`.${type}`)
    .cloneNode(true);

  const wasModalOpen = document.body.classList.contains('modal-open');

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onMessageEscKeydown, true);

    if (!wasModalOpen) {
      document.body.classList.remove('modal-open');
    }
  };

  function onMessageEscKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  const onMessageClick = (evt) => {
    if (!evt.target.closest(`.${type}__inner`)) {
      closeMessage();
    }
  };

  message.querySelector(`.${type}__button`)
    .addEventListener('click', closeMessage);

  message.addEventListener('click', onMessageClick);

  document.body.append(message);
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onMessageEscKeydown, true);
};

const showSuccessMessage = () => {
  showMessage('success');
};

const showErrorMessage = () => {
  showMessage('error');
};

export {showLoadError, showSuccessMessage, showErrorMessage};
