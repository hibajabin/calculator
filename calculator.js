const display = document.getElementById("display");
const buttons = document.querySelectorAll(".box");

buttons.forEach(button => {
    button.addEventListener("click",()=>{
        let value = button.innerText;

        if(value==="AC"){
            display.value="";
            return;
        }
        if(value==="C"){
            display.value=display.value.slice(0,-1);
            return;
        }
        if(value==="x"){
            display.value +="*";
            return;
        }
        if(value==="="){
            display.value=eval(display.value);
            return;
        }
        display.value+=value;
    });

});