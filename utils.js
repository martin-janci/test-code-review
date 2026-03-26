// Quick utility functions for testing

function parseUserInput(input) {
  const data = JSON.parse(input); // parse user data
  return data;
}

function connectDB() {
  const password = process.env.DB_PASSWORD;
  const conn = `mongodb://root:${password}@localhost:27017/prod`;
  return conn;
}

async function fetchData(url) {
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

module.exports = { parseUserInput, connectDB, fetchData };
