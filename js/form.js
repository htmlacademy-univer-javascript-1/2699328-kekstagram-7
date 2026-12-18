import {sendData} from './api.js';
import {showSuccessMessage, showErrorMessage} from './messages.js';
import {form, previewImage} from './upload-elements.js';
import {initScale, resetScale} from './scale.js';
import {initEffects, resetEffects} from './effects.js';
import {isEscapeKey} from './util.js';

const MAX_HASHTAG_COUNT = 5;
const MAX_HASHTAG_LENGTH = 20;
const HASHTAG_PATTERN = new RegExp(`^#[\\p{L}\\p{N}]{1,${MAX_HASHTAG_LENGTH - 1}}$`, 'u');
const SUBMITTING_TEXT = 'Публикую...';
const HashtagError = {
  FORMAT: `Хештег должен начинаться с # и содержать от 1 до ${MAX_HASHTAG_LENGTH - 1} букв или цифр после решётки`,
  COUNT: `Можно указать не больше ${MAX_HASHTAG_COUNT} хештегов`,
  DUPLICATE: 'Хештеги не должны повторяться, даже в разном регистре'
};

const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const closeButton = form.querySelector('.img-upload__cancel');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');
const submitButtonText = submitButton.textContent;
const effectPreviews = form.querySelectorAll('.effects__preview');
const defaultPreviewSrc = previewImage.getAttribute('src');

let previewUrl = null;
let formController;
let hashtagError = '';

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--error',
  successClass: 'img-upload__field-wrapper--success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__error'
});

const getHashtagError = (value) => {
  const hashtags = value.match(/\S+/gu) || [];
  if (hashtags.length > MAX_HASHTAG_COUNT) {
    return HashtagError.COUNT;
  }

  const uniqueHashtags = new Set();
  for (const hashtag of hashtags) {
    if (!HASHTAG_PATTERN.test(hashtag)) {
      return HashtagError.FORMAT;
    }

    const normalizedHashtag = hashtag.toLowerCase();
    if (uniqueHashtags.has(normalizedHashtag)) {
      return HashtagError.DUPLICATE;
    }

    uniqueHashtags.add(normalizedHashtag);
  }

  return '';
};

const validateHashtags = (value) => {
  hashtagError = getHashtagError(value);
  return !hashtagError;
};

pristine.addValidator(hashtagsInput, validateHashtags, () => hashtagError);

const resetPreview = () => {
  if (!previewUrl) {
    return;
  }

  previewImage.src = defaultPreviewSrc;
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = '';
  });

  URL.revokeObjectURL(previewUrl);
  previewUrl = null;
};

const showPreview = (file) => {
  resetPreview();
  previewUrl = URL.createObjectURL(file);
  previewImage.src = previewUrl;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url("${previewUrl}")`;
  });
};

const closeForm = () => {
  formController.abort();
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  form.reset();
  fileInput.value = '';
  resetScale();
  resetEffects();
  resetPreview();
  pristine.reset();
};

const onCloseButtonClick = (evt) => {
  evt.preventDefault();
  closeForm();
};

const onDocumentKeydown = (evt) => {
  const isEditingText = evt.target === hashtagsInput || evt.target === descriptionInput;
  if (isEscapeKey(evt) && !isEditingText && !submitButton.disabled) {
    evt.preventDefault();
    closeForm();
  }
};

const onPreviewError = () => {
  closeForm();
  showErrorMessage();
};

const setSubmitting = (isSubmitting) => {
  submitButton.disabled = isSubmitting;
  closeButton.disabled = isSubmitting;
  submitButton.textContent = isSubmitting ? SUBMITTING_TEXT : submitButtonText;
};

const onFormSubmit = async (evt) => {
  evt.preventDefault();

  if (submitButton.disabled || !pristine.validate()) {
    return;
  }

  const formData = new FormData(form);
  setSubmitting(true);

  try {
    await sendData(formData);
    closeForm();
    showSuccessMessage();
  } catch (error) {
    showErrorMessage();
  } finally {
    setSubmitting(false);
  }
};

const openForm = () => {
  formController = new AbortController();
  const options = {signal: formController.signal};
  initScale(options);
  initEffects(options);
  previewImage.addEventListener('error', onPreviewError, options);
  closeButton.addEventListener('click', onCloseButtonClick, options);
  form.addEventListener('submit', onFormSubmit, options);
  document.addEventListener('keydown', onDocumentKeydown, options);
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

const onFileInputChange = () => {
  const file = fileInput.files[0];
  if (!file) {
    return;
  }

  if (!previewUrl) {
    openForm();
  }
  showPreview(file);
};

fileInput.addEventListener('change', onFileInputChange);
