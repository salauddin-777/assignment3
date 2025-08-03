/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
var increaseSalary = 5/100;
for( var i = 1; i <=experience; i++){
    startingSalary += startingSalary * increaseSalary;
}
console.log(startingSalary.toFixed(2));