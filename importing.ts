import { Employee } from "./ClassAndObject";

let employee1 = new Employee("Mary", 35, 100_000);

console.log(employee1);

employee1.worked();
console.log(Employee.isEmployed);

Employee.payTax();




