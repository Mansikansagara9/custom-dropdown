// index.js
const greet = (name) => `Hi, ${name}! Welcome!`;
const { default: Dropdown } = require("./Dropdown");
module.exports = {
  greet,
  Dropdown,
};
