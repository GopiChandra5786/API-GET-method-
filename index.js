const axios = require("axios");

// API endpoint
const API_URL = "https://jsonplaceholder.typicode.com/posts/1";

/* ----------------------- 1. Using Callback ----------------------- */
function fetchDataWithCallback(callback) {
  axios
    .get(API_URL)
    .then((response) => callback(null, response.data))
    .catch((error) => callback(error, null));
}

/* ----------------------- 2. Using Promises ----------------------- */
function fetchDataWithPromise() {
  return axios.get(API_URL).then((response) => response.data);
}

/* ----------------------- 3. Using Async/Await ----------------------- */
async function fetchDataWithAsyncAwait() {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    throw error;
  }
}

/* ----------------------- Run all three ----------------------- */
console.log("Fetching data with Callback:");
fetchDataWithCallback((error, data) => {
  if (error) {
    console.error("Callback Error:", error);
  } else {
    console.log("Callback Data:", data);
  }
});

console.log("\nFetching data with Promise:");
fetchDataWithPromise()
  .then((data) => console.log("Promise Data:", data))
  .catch((error) => console.error("Promise Error:", error));

console.log("\nFetching data with Async/Await:");
(async () => {
  try {
    const data = await fetchDataWithAsyncAwait();
    console.log("Async/Await Data:", data);
  } catch (error) {
    console.error("Async/Await Error:", error);
  }
})();
