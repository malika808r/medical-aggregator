import axios from 'axios';


const BASE_URL = 'https://api.openalex.org/works';

export const fetchArticles = async (searchQuery, page, year) => {
  
  const query = searchQuery || 'biotechnology';
  
  
  const params = {
    search: query,
    page: page,
    'per-page': 10,
  };

  
  if (year) {
    params.filter = `publication_year:${year}`;
  }

  const response = await axios.get(BASE_URL, { params });
  return response.data; 
};