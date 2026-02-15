// message menu
let messagescontainer = document.getElementById('messages-container');
let messagesarea = document.getElementById ('messages-area');
messagescontainer.addEventListener ( "click" , function(){
    messagesarea.style.display = messagesarea.style.display ==="block" ? "none" : "block";
});
// message menu chat
let messagescontainerchat = document.getElementById('messages-container-chat');
let messagesareachat = document.getElementById ('messages-area-chat');
messagescontainerchat.addEventListener ( "click" , function(){
    messagesareachat.style.display = messagesareachat.style.display ==="block" ? "none" : "block";
});

// message menu bell
let messagescontainerbell = document.getElementById('messages-container-bell');
let messagesareabell = document.getElementById ('messages-area-bell');
messagescontainerbell.addEventListener ( "click" , function(){
    messagesareabell.style.display = messagesareabell.style.display ==="block" ? "none" : "block";
});

// message menu phone
let messagescontainerphone = document.getElementById('messages-container-phone');
let messagesareaphone = document.getElementById ('messages-area-phone');
messagescontainerphone.addEventListener ( "click" , function(){
    messagesareaphone.style.display = messagesareaphone.style.display ==="block" ? "none" : "block";
});
    

