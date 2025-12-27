
function add(number1 , number2){
  return number1 + number2;
} 
 function subtract(number1 , number2){ 
  return number1 - number2; 
} 
function multiply(number1 , number2){
  return number1 * number2;
}
function divide(number1, number2){
  return number1 / number2;
}



$(document).ready(function(){ 
    $("form#Calculators").submit(
      function(event){ 
        event.preventDefault();
       
        const number1 = parseInt($("#input1").val());
        const number2 = parseInt($("#input2").val());
         const operator = 
         $("input:radio[name=operator]:checked").val();
         console.log("1st number:" + number2);//for debugging
         console.log("2nd number" + number2) // for debugging
         console.log("operator:" + operator)
          let result;
          if (operator ==="add"){
            result = add(number1,number2);
          } else if (operator === "subtract"){
            result = subtract(number1 , number2);
          } else if (operator === "multiply"){  
            result = multiply(number1, number2);
          } else if (operator === "divide"){
            result = divide(number1 ,number2);
          } 
          
           
          $("#output").text(result);
          
     

    }
      
      )
})


/*function add (number1,number2){
  return number1 + number2; 
}

const number1 = parseInt(prompt("Enter a number"));
const number2 = parseInt(prompt("Enter another number"))
const result = add(number1,number2);
alert(result);*/
