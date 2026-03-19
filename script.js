const display=document.getElementById("display");
function appendToDisplay(input){
display.value+=input;
}
function clearDisplay(){
display.value="";
}
function calculate(){
    try{
        let expression=display.value.replace('%','/100');
        display.value=Function("return " + expression)();
    }
    catch{
        display.value="Error";
    }
}
function deleteLast(){
    display.value=display.value.slice(0, -1);
}
function square(){
    try{
        display.value=Math.pow(eval(display.value), 2);
    }
    catch{
        display.value="Error";
    }
}
