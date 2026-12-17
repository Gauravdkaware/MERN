const math = require("./math");

num1 = 10;
num2 = 20;

resultOfAdd = math.addition(num1, num2);
console.log("RESULT ADD=> " + resultOfAdd);

resultOfSub = math.substraction(num1, num2);
console.log("RESULT SUB=> " + resultOfSub);

resultOfMulti = math.multiplication(num1, num2);
console.log("RESULT MULTI=> " + resultOfMulti);

resultOfDiv = math.division(num1, num2);
console.log("RESULT DIV=> " + resultOfDiv);

// OS Built-in MODULE Info
console.log("--------------------");
const os = require("os");
console.log("Memory => " + os.totalmem);
console.log("HostName => " + os.hostname);
console.log("Platform => " + os.platform);
console.log("Home Directory => " + os.homedir);

const path = require("path");
console.log("Basename => " + path.basename("./app.js"));
console.log("Dir Name => " + path.dirname(__dirname));
