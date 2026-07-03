const myPromise = new Promise((resolve, reject) => {
  // Use the native fetch API
  fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((response) => {
      // Check if the network request was successful
      if (!response.ok) {
        reject("Network response was not ok");
      }
      return response.json(); // Convert response to JSON
    })
    .then((data) => {
      resolve(data); // Successfully return the data
    })
    .catch((error) => {
      reject(error); // Handle any network or parsing errors
    });
});

// Using the promise
myPromise
  .then((data) => console.log("Fetched data:", data))
  .catch((err) => console.error("Error:", err));
