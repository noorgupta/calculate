// 1️⃣ Create the calculator container
const calculator =document.createElement('div');
calculator.className="calculator";
document.body.appendChild(calculator);

// 2️⃣ Create the display area
const display=document.createElement('input');
display.className='display';
display.type='text';
display.disabled=true;
calculator.appendChild(display);

// 3️⃣ Button labels in order
const buttons=[
  '7', '8', '9', '÷',
  '4', '5', '6', '×',
  '1', '2', '3', '-',
  '0', '.', '⌫', '+',
  'C', '='
];

// 4️⃣ Create buttons dynamically
buttons.forEach(label=>{
    const btn=document.createElement('button');
    btn.textContent=label;
    btn.className='btn';
    calculator.appendChild(btn);
});


let current='';
let previous='';
let operator='';

const allButtons=document.querySelectorAll('.btn');

allButtons.forEach(button=>{
    button.addEventListener('click',()=>{
        handleButtonClick(button.textContent);
    });
});

function handleButtonClick(value){
    if(!isNaN(value)|| value==='.'){
        current += value;
        display.value=current;
    }
    else if(value==='C'){
        current='';
        previous='';
        operator='';
        display.value='';
    }
    else if(value==="⌫"){
        current=current.slice(0,-1);
        display.value=current;
    }
    else if(value==="="){
         
        if(previous && current && operator){
            display.value=calculate();
            current=display.value();
            previous='';
            operator='';
        }
    }
    else{
        if(current){
            operator=value;
            previous=current;
            current='';
        }
    }
}

function calculate(){
    const num1=parseFloat(previous);
    const num2=parseFloat(current);

    switch(operator){
        case "+" : return num1 + num2 ;
        case "-" : return num1 - num2 ;
        case "×" : return num1 * num2 ;
        case "÷" : return num2 !==0? num1/num2:"Error";
        default : return "";
    }
}

document.addEventListener('keydown',function(e){
    let key=e.key; //the actual key pressed

    if(!isNaN(key) || key === "."){

        current += key;
        display.value=current;
    }
    else if(["+", "-", "*", "/"].includes(key)){
         
        operator=key;
        previous=current;
        current="";
    }
    else if(key === "Enter" || key === "="){
        calculate();
    }
    else if(key === "Backspace"){
        current=current.slice(0,-1);
        display.value=current;
    }
    else if(key==="Escape"){
        current="";
        previous='';
        operator='';
        display.value='';
    }
})

