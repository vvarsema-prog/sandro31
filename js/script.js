var x = "5";
var y = 5;
console.log(typeof x);
console.log(typeof y);

{
    var username = "sandro"
    console.log(username);
    
}
{
    const username = 1990

}
{
    let a = 5; b = 7; c = 7;
    c = b
    c = "sandro"
    console.log(a + b);
    c = a + b
    console.log(c);
    a = a + b;
    console.log(a);
    a = a + b
    a+=b
    
    
}

{
    let a = 6; b = 7;
    console.log(a < b);
    

    if(a > b){
       console.log("cheshmaritia"); 
    }
     else{
        console.log("mcdaria");
        
     }   
        
}

function ricxvisgamocnoba(){
    {
         let a =document.getElementById("ricxvi").value ;
        if(a < 0){
            console.log(a, "uaryofitia");
            
        }
        else if(a > 0){
                console.log(a = "cheshmaritia");  
        }
        else if(a == 0){
            console.log(a = "nulis tolia");
            
        }
        else{
            console.log("ricxvi ar chagiweria");
            
        }
    }

}

let ricxvi = parseInt(Math.random()*10);
console.log(ricxvi);
function gamoicaniricxvi(){
    let chaipiqrericxvi = parseInt(document.getElementById("ricxvi").value) ;
    console.log(chaipiqrericxvi);
    console.log(typeof(chaipiqrericxvi), typeof(ricxvi));
    
    
    if(chaipiqrericxvi === ricxvi){
            window.alert("gamoicani");
    }
}