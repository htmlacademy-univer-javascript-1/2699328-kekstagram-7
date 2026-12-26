const isEscapeKey = (evt) => evt.key === 'Escape';

const debounce = (callback, timeoutDelay) => {
  let timeoutId;

  return (...parameters) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...parameters), timeoutDelay);
  };
};

export {isEscapeKey, debounce};
