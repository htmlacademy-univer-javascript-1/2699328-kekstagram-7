const getRandomInteger = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const isEscapeKey = (evt) => evt.key === 'Escape';

const debounce = (callback, timeoutDelay = 500) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), timeoutDelay);
  };
};

const shuffleArray = (items) => {
  const shuffled = items.slice();

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = getRandomInteger(0, i);
    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }

  return shuffled;
};

export {getRandomInteger, isEscapeKey, debounce, shuffleArray};
