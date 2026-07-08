
let hexaCode = document.getElementById("hexa");
let generateColorBtn = document.getElementById("generateColor");
let copyBtn = document.getElementById("copy");
let copiedMessage = document.getElementById("copied-message");


 function generateColor(){
    let hexa = ["#"];
    let hexchars =[0,1,2,3,4,5,6,7,8,9 ,'A','B','C','D','E','F'];
    for(let i=0 ; i <=5 ; i++){
        hexa.push(hexchars[Math.floor(Math.random()*16)]);
        

    }

    return hexa.join("");
}




generateColorBtn.addEventListener("click", function(){
    
let color = generateColor();

    document.body.style.backgroundColor= color;
    hexaCode.style.color= color;
    hexaCode.textContent= color;
    

    


});

copyBtn.addEventListener("click", function(){

    // hexaCode.select();
    // hexaCode.setSelectionRange(0,99999);
    navigator.clipboard.writeText(hexaCode.textContent);
 
     copiedMessage.style.opacity="1";
    
     copiedMessage.textContent="Copied!";
     setTimeout( function(){
             
     copiedMessage.style.opacity ="0";
        
     }, 1000);

     
});


