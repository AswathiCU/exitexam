import axios from "axios";
const axiosInstance=axios.create({
    baseURL:'http://localhost:3000'
})

axiosInstance.interceptors.request.use(function (config) {
    // Do something before request is sent
     const accessToken=localStorage.getItem('logintoken');
    if(accessToken){
        if(config){
            config.headers.token=accessToken;
        }
    }

    return config;
  }, function (error) {
    return Promise.reject(error);
  }
  
);

export default axiosInstance