// Promise that resolves a string
const myPromise: Promise<string> = new Promise((resolve, reject) => {
  const success = true;

  setTimeout(() => {
    if (success) {
      resolve("Operation succeeded!"); // must be string
    } else {
      reject("Operation failed!"); // string or Error
    }
  }, 1000);
});

// Consume the promise
myPromise
  .then((result: string) => console.log(result))
  .catch((error: string) => console.log(error));
    