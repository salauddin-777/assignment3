/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
for(var n =1; n <=lastDay; n++){
    if(n % 3 === 0){
        console.log(n +' - medicine');
    }
    else{
        console.log(n + ' - rest');
    }
}