import {getData} from './api.js';
import {initFilters} from './filters.js';
import {renderPictures} from './pictures.js';
import {showLoadError} from './messages.js';
import './form.js';

getData()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos);
  })
  .catch(() => {
    showLoadError();
  });
