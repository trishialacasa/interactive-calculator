const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const result = document.getElementById('result');

function validateInputs() {

    if(num1.value === '' || num2.value === ''){
        result.textContent = 'Result: Please enter both numbers';
        return false;
    }

    return true;
}

document.getElementById('addBtn').addEventListener('click', function(){

    if(!validateInputs()) return;

    const sum =
    parseFloat(num1.value) + parseFloat(num2.value);

    result.textContent = 'Result: ' + sum;
});

document.getElementById('subtractBtn').addEventListener('click', function(){

    if(!validateInputs()) return;

    const difference =
    parseFloat(num1.value) - parseFloat(num2.value);

    result.textContent = 'Result: ' + difference;
});

document.getElementById('multiplyBtn').addEventListener('click', function(){

    if(!validateInputs()) return;

    const product =
    parseFloat(num1.value) * parseFloat(num2.value);

    result.textContent = 'Result: ' + product;
});

document.getElementById('divideBtn').addEventListener('click', function(){

    if(!validateInputs()) return;

    if(parseFloat(num2.value) === 0){
        result.textContent = 'Result: Cannot divide by zero';
        return;
    }

    const quotient =
    parseFloat(num1.value) / parseFloat(num2.value);

    result.textContent = 'Result: ' + quotient;
});


document.addEventListener('keydown', function(event){

    if(event.key === 'Enter'){

        if(!validateInputs()) return;

        const sum =
        parseFloat(num1.value) + parseFloat(num2.value);

        result.textContent = 'Result: ' + sum;
    }

});