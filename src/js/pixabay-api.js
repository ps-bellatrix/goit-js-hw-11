import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '59196021-12bea312cb58bca4b446a7379';

export function getImagesByQuery(query) {
  return axios
    .get(BASE_URL, {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(response => response.data);
}
