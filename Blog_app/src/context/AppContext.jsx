//Its purpose is to store global data that every component can access without passing props manually.

import {createContext, useContext, useEffect, useState} from 'react';

//axios → Makes API requests
import axios from "axios";

import { useNavigate } from 'react-router-dom';

//Toast is used to pop-up small notification
import toast from 'react-hot-toast';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const AppContext =  createContext();

export const AppProvider = ({ children }) => {

  const navigate = useNavigate()

  //use token for authentication and storen in browser local storage
  const [token, setToken] = useState(null)

  //Store all blog data in this blog state
  const [blogs, setBlogs] = useState([])

  //Filter the input
  const [input, setInput] = useState("")

const fetchBlogs = async () => {
  try {
    const { data } = await axios.get("/api/blog/all");

    if (data.success) {
      setBlogs(data.blogs);
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.message);
  }
};
  useEffect(()=>{
    fetchBlogs();
    const token = localStorage.getItem('token')
    if(token){
      setToken(token);
      axios.defaults.headers.common['Authorization'] = `${token}`
      //token is used for authorization, whenever admin will login token will be pass
    }
  },[])

  const value = {
    axios, navigate, token, setToken, blogs, setBlogs, input, setInput
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
      return useContext(AppContext)
};