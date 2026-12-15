// Basic Example of IndexedDB usage
// const request = window.indexedDB.open("MyDatabase", 1);

// request.onsuccess = (event) => {
//   const db = event.target.result;
//   console.log("Database opened successfully:", db);
// };

// request.onerror = (event) => {
//   console.error("Database error:", event.target.error);
// };


// Complete Example of IndexedDB usage with Promises
let db;

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("MyAppDB", 1);

    request.onupgradeneeded = function (event) {
      const database = event.target.result;

      if (!database.objectStoreNames.contains("users")) {
        database.createObjectStore("users", {
          keyPath: "id",
        });
      }
    };

    request.onsuccess = function (event) {
      db = event.target.result;
      resolve(db);
    };

    request.onerror = function () {
      reject(request.error);
    };
  });
}

function addUser(user) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(["users"], "readwrite");

    const store = transaction.objectStore("users");

    store.put(user);

    transaction.oncomplete = function () {
      resolve("User saved successfully");
    };

    transaction.onerror = function () {
      reject(transaction.error);
    };

    transaction.onabort = function () {
      reject(transaction.error ?? new Error("Transaction aborted"));
    };
  });
}

function getUser(id) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(["users"], "readonly");

    const store = transaction.objectStore("users");

    const request = store.get(id);

    request.onsuccess = function () {
      resolve(request.result);
    };

    request.onerror = function () {
      reject(request.error);
    };
  });
}

async function main() {
  try {
    await openDatabase();

    await addUser({
      id: 1,
      name: "Naman",
      email: "naman@example.com",
    });

    const user = await getUser(1);

    console.log(user);
  } catch (error) {
    console.error(error);
  }
}

main();
