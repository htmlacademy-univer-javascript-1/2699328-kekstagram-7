const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const request = async (url, options) => {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status}`);
  }

  return response;
};

const getData = async () => {
  const response = await request(`${BASE_URL}/data`);
  return response.json();
};

const sendData = (body) => request(BASE_URL, {method: 'POST', body});

export {getData, sendData};
