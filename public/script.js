document.getElementById("feedbackForm").addEventListener("submit",function(e){

    e.preventDefault();
    
    const name = document.getElementById("feedbackName").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    
    fetch("/submit-feedback",{
    
    method:"POST",
    
    headers:{
    "Content-Type":"application/json"
    },
    
    body:JSON.stringify({name,email,message})
    
    })
    
    .then(res=>res.json())
    
    .then(data=>{
    document.getElementById("response").innerText=data.message;
    });
    
    });