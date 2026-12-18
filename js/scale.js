import {form, previewImage} from './upload-elements.js';

const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const smallerButton = form.querySelector('.scale__control--smaller');
const biggerButton = form.querySelector('.scale__control--bigger');
const scaleInput = form.querySelector('.scale__control--value');

const updateScale = (value) => {
  scaleInput.value = `${value}%`;
  previewImage.style.transform = `scale(${value / 100})`;
};

const changeScale = (step) => {
  const currentScale = parseInt(scaleInput.value, 10);
  const newScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, currentScale + step));

  updateScale(newScale);
};

const onSmallerButtonClick = () => {
  changeScale(-SCALE_STEP);
};

const onBiggerButtonClick = () => {
  changeScale(SCALE_STEP);
};

const initScale = (options) => {
  smallerButton.addEventListener('click', onSmallerButtonClick, options);
  biggerButton.addEventListener('click', onBiggerButtonClick, options);
};

const resetScale = () => {
  updateScale(MAX_SCALE);
};

export {initScale, resetScale};
