import {debounce} from './util.js';
import {renderPictures} from './pictures.js';

const RANDOM_PHOTOS_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';

const photoFilters = document.querySelector('.img-filters');
const photoFiltersForm = photoFilters.querySelector('.img-filters__form');

const getRandomItems = (items, limit) => {
  const shuffledItems = items.slice();
  const count = Math.min(limit, items.length);

  for (let i = 0; i < count; i++) {
    const randomIndex = i + Math.floor(Math.random() * (shuffledItems.length - i));
    [shuffledItems[i], shuffledItems[randomIndex]] = [shuffledItems[randomIndex], shuffledItems[i]];
  }

  return shuffledItems.slice(0, count);
};

const createFilters = (photos) => {
  const discussedPhotos = photos.slice().sort((firstPhoto, secondPhoto) =>
    secondPhoto.comments.length - firstPhoto.comments.length);

  return {
    'filter-default': () => photos,
    'filter-random': () => getRandomItems(photos, RANDOM_PHOTOS_COUNT),
    'filter-discussed': () => discussedPhotos
  };
};

const initFilters = (photos) => {
  const availableFilters = createFilters(photos);
  let selectedButton = photoFiltersForm.querySelector(`.${ACTIVE_CLASS}`);
  const updatePictures = debounce((filterId) => {
    renderPictures(availableFilters[filterId]());
  }, RENDER_DELAY);

  const onPhotoFiltersFormClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');

    if (!button) {
      return;
    }

    if (selectedButton !== button) {
      selectedButton.classList.remove(ACTIVE_CLASS);
      button.classList.add(ACTIVE_CLASS);
      selectedButton = button;
    }

    updatePictures(button.id);
  };

  photoFiltersForm.addEventListener('click', onPhotoFiltersFormClick);
  photoFilters.classList.remove('img-filters--inactive');
};

export {initFilters};
