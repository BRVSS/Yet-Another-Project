//runs alert upon loading of page 
    //alert('Hello World!');
/*-----------------------------------------------------------------------------------------------------------*/
//runs alert() upon button click
//function declaration works anywhere in code, can be run again
//clickOmatic() function declaration now in js file; standard w/function keyword
function clickOmatic() {
         alert('Clicked!');
     }
    
//function expression runs inline => only executed when compiler comes upon them in code, usually not run again
//clickOmatic function *expression*, using let keyword (usually used for declaring variables)
    /* let clickOmatic = function(){
        alert('Hello!');
    };*/

//clickOmatic function *expression*, using arrow function [since no input, can use empty parenthases]
    //let clickOmatic = () => alert('Hello World!'); 
//arrow function is shorthand for function expression above, lets function expression on 1 line

/*-----------------------------------------------------------------------------------------------------------*/
//Event listener => when attached to object, waits for certain event ('listening') before calling action
//create constant variable click2 and uses document master object to find button via its ID 'click1'
/*const click2 = document.getElementById('click1'); || allows event listener to attach to button element */

//attaches event listener listening for event keyword "click"
/*click2.addEventListener("click", (event) =>{
    clickOmatic();
}); || when click2 has click event happen to it, call clickOmatic function */

/*-----------------------------------------------------------------------------------------------------------*/
//tells java to wait until window is loaded to run function expression
window.onload = function(){
const click2 = document.getElementById('click1'); 

click2.addEventListener("click", (event) =>{
    clickOmatic();
});
};

/*-----------------------------------------------------------------------------------------------------------*/
//scroll reveal
//ScrollReveal()=main object || .reveal()=reveal method || .site=element being revealed || delay=specs about *how* reveal [1000ms]
ScrollReveal().reveal('.site', {delay: 1000}); //can also put in window.onload