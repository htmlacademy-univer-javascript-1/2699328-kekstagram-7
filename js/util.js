const getRandomInteger = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const isEscapeKey = (evt) => evt.key === 'Escape';

const debounce = (callback, timeoutDelay) => {
  let timeoutId;

  return (...parameters) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...parameters), timeoutDelay);
  };
};

const getRandomItems = (items, limit) => {
  const shuffledItems = items.slice();
  const count = Math.min(limit, items.length);

  for (let i = 0; i < count; i++) {
    const randomIndex = getRandomInteger(i, shuffledItems.length - 1);
    [shuffledItems[i], shuffledItems[randomIndex]] = [shuffledItems[randomIndex], shuffledItems[i]];
  }

  return shuffledItems.slice(0, count);
};

export {isEscapeKey, debounce, getRandomItems};
