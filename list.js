let input=document.querySelector(".add-task input");
let addbutton=document.querySelector(".add-task .plus");
let taskcontainer=document.querySelector(".tasks-content ");
// let notasksmsg=document.querySelector(".no-tasks-message ");
let taskcount=document.querySelector(".tasks-count span");
let taskcompleted=document.querySelector(".tasks-completed span");

// focus on input 
window.onload=function(){
    input.focus();
};


// add task

addbutton.onclick = function(){
    if(input.value === ''){
        console.log("no value");
    //    Swal.fire({ 
        
    //     text: "no value",
    //     icon: "error"
    //    }); 
    }
    else{  
        // // console.log(input.value)
        // Swal.fire({
        //     text:"value",
        //     icon:"success",
        // });

// let notasksmsg=document.querySelector(".no-tasks-message ");

let notasksmsg = document.querySelector(".no-tasks-message");

if(document.body.contains(document.querySelector(".no-tasks-message"))){

        // remove no tasks message
    notasksmsg.remove();
}
// create span elemrnt
    let mainspan=document.createElement("span");
    // create delete button
    let deletebutton=document.createElement("span");
    // create the span text
    let text =document.createTextNode(input.value);
    // create the delete button text
    let deletetext=document.createTextNode("Delete");
    // add text to span
    
    mainspan.appendChild(text);



    // add class to span 
    mainspan.className='task-box'


    // add text to delete button
    deletebutton.appendChild(deletetext);


    // add class to delete button
    deletebutton.className='delete';

    mainspan.appendChild(deletebutton);

    // add the task to the container
    taskcontainer.appendChild(mainspan);

input.value='';
input.focus();

calculatetasks();

    }
};
document.addEventListener('click',function(e){

    if(e.target.className =='delete'){

        // remove current task
        e.target.parentNode.remove();
    
if(taskcontainer.childElementCount == 0){  
     creatnotasks();
}
}

    if(e.target.classList.contains('task-box')){
        e.target.classList.toggle('finished');
    }

    // calculate tasks
    calculatetasks();

    
});
function creatnotasks(){
    let msgspan=document.createElement("span");
    let msgtext=document.createTextNode("No Tasks To Show");
    msgspan.appendChild(msgtext);
    msgspan.className='no-tasks-message';
    taskcontainer.appendChild(msgspan);
}
//function to calculate tasks 
function calculatetasks(){
    taskcount.innerHTML=document.querySelectorAll('.tasks-content .task-box').length;
    taskcompleted.innerHTML=document.querySelectorAll('.tasks-content .finished').length;
}


