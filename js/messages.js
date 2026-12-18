import {isEscapeKey} from './util.js';

const successTemplate = document.querySelector('#success');
const errorTemplate = document.querySelector('#error');

const showLoadError = () => {
  const errorMessage = document.createElement('p');

  errorMessage.classList.add('load-error');
  errorMessage.setAttribute('role', 'alert');
  errorMessage.textContent =
    'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

  document.body.append(errorMessage);
};

const showMessage = (template) => {
  const message = template.content.firstElementChild.cloneNode(true);

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onDocumentKeydown, true);
  };

  function onDocumentKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  const onMessageClick = (evt) => {
    if (evt.target === message || evt.target.closest(`.${template.id}__button`)) {
      closeMessage();
    }
  };

  message.addEventListener('click', onMessageClick);

  document.body.append(message);
  document.addEventListener('keydown', onDocumentKeydown, true);
};

const showSuccessMessage = () => {
  showMessage(successTemplate);
};

const showErrorMessage = () => {
  showMessage(errorTemplate);
};

export {showLoadError, showSuccessMessage, showErrorMessage};
