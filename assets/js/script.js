
// // sidebar toggle
// let sidebar =document.getElementById("sidebar");
// let content =document.querySelector("#content");
// let toggle_sidebar = document.querySelector("#sidebar-toggle");


// toggle_sidebar.addEventListener("click",()=>{
//     //الحصول عللى العرض الفعلي للشريط الجانبي
//     let sidebarWidth = window.getComputedStyle(sidebar).width;
//     if (sidebarWidth == "250px"){
//         sidebar.style.width = "0";
//         content.style.marginRight = "0";
//     }  
//         else{
//             sidebar.style.width="250px";
//             content.style.marginRight="250px";
//             }
    

// });

// new side bar toggle
let sidebar = document.getElementById("sidebar");
let content = document.querySelector("#content");
let toggle_sidebar = document.querySelector("#sidebar-toggle");
toggle_sidebar.addEventListener("click" , ()=>{
    let sidebarRight = window.getComputedStyle(sidebar).right;
    if(window.innerWidth >767){
        if(sidebarRight==="0px"){
            sidebar.style.right = "-250px";
            content.style.marginRight = "0";
        } else {
            sidebar.style.right = "0";
            content.style.marginRight = "250px";
        }  
     }else{
        // 
        if (sidebarRight==="0px"){
            sidebar.style.right = "-250px";
        }else{
            sidebar.style.right = "0";
        }
     }
});     




// // new DataTable('#example');

// new DataTable('#customer-table', {
//     responsive: true,
//     // language: {url: '//cdn.datatables.net/plug-ins/1.10.21/i18n/Arabic.json'},
//     layout: {
//         topStart: {
//             buttons:[{extends:'copy',text:'نسخ'},{extends:'print',text:'طباعة'},{extends:'excel',text:'إكسل'},{extends:'pdf',text:'pdf'}]
            
//         }
//     }
// });





// loader script
window.onload= function(){
    document.getElementById('loader').style.display="none";
};