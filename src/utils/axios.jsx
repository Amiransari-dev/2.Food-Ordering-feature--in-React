import axios from "axios";

const instance = axios.create({
    baseURL : "https://fakestoreapi.com",
    // withCredentials : true  //  jab cookie chahiye hota hai
});


// Interceptor = ek middleware jo request/response ke beech me extra kaam karne deta hai (jaise token inject karna, error handle karna). ✅

// Add a request interceptor
instance.interceptors.request.use(
    function (config) {
        console.log("request---->",config);
        
    return config;
  }, function (error) {
    return Promise.reject(error);
  });

// Add a response interceptor
instance.interceptors.response.use(
    function (response) {
        console.log("response ---->", response);
        
    return response;
  }, function (error) {
    return Promise.reject(error);
  });

export default instance;