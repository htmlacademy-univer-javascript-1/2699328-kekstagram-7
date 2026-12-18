import {form, previewImage} from './upload-elements.js';

const DEFAULT_EFFECT = 'none';

const EFFECTS = {
  none: {filter: '', min: 0, max: 1, step: 0.1, unit: ''},
  chrome: {filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: ''},
  sepia: {filter: 'sepia', min: 0, max: 1, step: 0.1, unit: ''},
  marvin: {filter: 'invert', min: 0, max: 100, step: 1, unit: '%'},
  phobos: {filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px'},
  heat: {filter: 'brightness', min: 1, max: 3, step: 0.1, unit: ''}
};

const effectsList = form.querySelector('.effects__list');
const effectLevelContainer = form.querySelector('.img-upload__effect-level');
const effectLevelInput = form.querySelector('.effect-level__value');
const slider = form.querySelector('.effect-level__slider');

let currentEffect = DEFAULT_EFFECT;

const getSliderOptions = ({min, max, step}) => ({
  range: {min, max},
  start: max,
  step
});

const onEffectLevelUpdate = (values) => {
  if (currentEffect === DEFAULT_EFFECT) {
    previewImage.style.filter = '';
    effectLevelInput.value = '';
    return;
  }

  const {filter, unit} = EFFECTS[currentEffect];
  const value = Number(values[0]);

  previewImage.style.filter = `${filter}(${value}${unit})`;
  effectLevelInput.value = values[0];
};

const changeEffect = (effect) => {
  currentEffect = effect;

  effectLevelContainer.classList.toggle(
    'hidden',
    currentEffect === DEFAULT_EFFECT
  );

  slider.noUiSlider.updateOptions(getSliderOptions(EFFECTS[currentEffect]));
};

const onEffectsChange = (evt) => {
  if (evt.target.matches('.effects__radio')) {
    changeEffect(evt.target.value);
  }
};

const initEffects = (options) => {
  noUiSlider.create(slider, {
    ...getSliderOptions(EFFECTS[DEFAULT_EFFECT]),
    connect: 'lower'
  });
  slider.noUiSlider.on('update', onEffectLevelUpdate);
  effectsList.addEventListener('change', onEffectsChange, options);
};

const resetEffects = () => {
  changeEffect(DEFAULT_EFFECT);
  slider.noUiSlider.destroy();
};

export {initEffects, resetEffects};
