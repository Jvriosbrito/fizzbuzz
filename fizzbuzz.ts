//criar uma função que se ela receber um numero multiplo de 
// 3 ela retorna a string "fizz" e se ela receber um numero multiplo de
//  5 ela retorna a string "buzz", 
// e multiplo de 3 e 5 retorna "fizzbuzz"

function multiplos(num1: number){
    if (num1%3==0 && num1%5==0){
        return "fizzbuzz";
    }
    if (num1%3==0 ){
        return "fizz";
    }
    if (num1%5==0){
        return "buzz";
    }

};

console.log(multiplos(15));
console.log(multiplos(20));
console.log(multiplos(18));