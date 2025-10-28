import axios from "axios"
axios.defaults.withCredentials = true;

const instance = axios.create({
    //baseURL: 'https://mutfak.feast.tr',
    
    baseURL: 'http://127.0.0.1:8000',
    withCredentials: true,
    
  });

  export default instance