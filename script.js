var age = document.getElementById("age");
var height = document.getElementById("height");
var weight = document.getElementById("weight");
var male = document.getElementById('m');
var female = document.getElementById('f');
var result = document.querySelector(".comment");

function calculateBMI() {
    if (age.value === "" || height.value === "" || weight.value === "" || (male.checked == false && female.checked == false)){
        alert("Please fill in all the required fields."); 
        return; 
    }else{
        countBMI();
    }
}
function countBMI() {
    var p = [age.value, height.value, weight.value];
    if(male.checked){
        p.push('male');
    }else if(female.checked){
        p.push('female');
    }

    var bmi = Number(p[2]) / ((Number(p[1]) / 100) ** 2);
    var result = '';
    if (bmi < 18.5) {
        result = 'Underweight';
    } else if (bmi >= 18.5 && bmi < 24.9) {
        result = 'Normal Weight';
    } else if (bmi >= 25 && bmi < 29.9) {
        result = 'Overweight';
    } else if (30 <= bmi&&bmi<=34.9) {
        result = 'Obesity';
    }  else if (bmi >= 35) {
        result = 'Extreme Obesity';
    } 
    
    
    document.querySelector('.comment').innerHTML = `You are <span id="comment">${result}</span>`;
    document.querySelector('#result').innerHTML = bmi.toFixed(2);
}