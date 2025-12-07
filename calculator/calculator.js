let inputBox = document.querySelector('.input-box');

function displayNumber(amount){
    inputBox.value =  inputBox.value + amount; 
}


function clearAmount(){
    inputBox.value = '';
}

function totalAmount(){

    try{
        inputBox.value = eval(inputBox.value);
    }catch(error){
        inputBox.value = 'Error';
    }
    
}
