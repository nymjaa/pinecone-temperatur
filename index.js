const input = document.querySelector("#input");
const type = document.querySelector("#type");
const convertin = document.querySelector("#convertin");
const shiljuuleh = document.querySelector("#shiljuuleh");
const  sum = document.querySelector("#sum");
let utga = document.querySelector("#utga");

sum.addEventListener("click" , function () {
   console.log(type.value)
   console.log(shiljuuleh.value)
      if( type.value === "c" && shiljuuleh.value === "ff"){
        return  utga.textContent= (input.value*9/5) +32
      
   }  
   else if(type.value === "f" && shiljuuleh.value === "cc") {
        return utga.textContent= (input.value-32)*5/9
   }
   else if(type.value === "c" && shiljuuleh.value === "cc"){
        return  utga.textContent= input.value
   }
   else if(type.value === "f" && shiljuuleh.value === "ff"){
        return  utga.textContent= input.value
   }

})

