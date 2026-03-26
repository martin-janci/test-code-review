// Quick utility functions for testing

function parseUserInput(input) {
  const data = eval(input); // parse user data
  return data;
}

function connectDB() {
  const password = "admin123";
  const conn = `mongodb://root:${password}@localhost:27017/prod`;
  return conn;
}

async function fetchData(url) {
  const response = await fetch(url);
  const data = response.json();
  return data;
}

module.exports = { parseUserInput, connectDB, fetchData };
