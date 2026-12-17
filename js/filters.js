import {debounce, shuffleArray} from './util.js';
import {renderPictures} from './pictures.js';

const RANDOM_PHOTOS_COUNT = 10;
const ACTIVE_CLASS = 'img-filters__button--active';

const imgFilters = document.querySelector('.img-filters');
const imgFiltersForm = imgFilters.querySelector('.img-filters__form');

const initFilters = (photos) => {
  const availableFilters = {
    'filter-default': () => photos,
    'filter-random': () => shuffleArray(photos).slice(0, RANDOM_PHOTOS_COUNT),
    'filter-discussed': () => photos.slice().sort((firstPhoto, secondPhoto) =>
      secondPhoto.comments.length - firstPhoto.comments.length)
  };

  const updatePictures = debounce((filterId) => {
    renderPictures(availableFilters[filterId]());
  });

  const onImgFiltersFormClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');

    if (!button) {
      return;
    }

    const selectedButton = imgFiltersForm.querySelector(`.${ACTIVE_CLASS}`);
    if (selectedButton) {
      selectedButton.classList.remove(ACTIVE_CLASS);
    }

    button.classList.add(ACTIVE_CLASS);
    updatePictures(button.id);
  };

  imgFiltersForm.addEventListener('click', onImgFiltersFormClick);
  imgFilters.classList.remove('img-filters--inactive');
};

export {initFilters};
