import axios from "axios";

const bookBaseUrl = axios.create({
  baseURL: "http://localhost:5000/book",
});

export default bookBaseUrl;
