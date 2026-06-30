let inputask =document.querySelector("#taskinput");
let sbt= document.querySelector("#submit");
let body =document.querySelector("body");
let ol=document.createElement('ol');
let div=document.querySelector("div");
ol.style.textAlign="center";
// ol.style.backgroundColor=" rgb(162, 234, 234)";
ol.style.border="3px black solid"
ol.style.borderRadius="10px"
let c=0;

sbt.addEventListener("click",function(){
    let li = document.createElement('li');
    li.innerHTML=inputask.value;
    li.classList.add("task");
    let del=document.createElement('button');
    del.innerHTML="delet";
    del.classList.add("dark")
    del.addEventListener("click",function(){
    del.classList.add("dark");
    li.remove();
    updateCount();
    c++;
    })
    localStorage.setItem("task", inputask.value)
    let x=localStorage.getItem("task");
    console.log(x)
    div.append(ol);
    li.append(del)
    ol.append(li);
    updateCount();
    del.addEventListener("mouseout",function(){
        del.style.backgroundColor="red";
    })

}
)

let count = document.createElement("p");
div.after(count);
count.style.textAlign="center"
function updateCount(){
    count.innerHTML =
    `The total tasks remaining: ${ol.children.length}`;
}

updateCount();

let theme= document.querySelector("#theme"); 
theme.classList.add("theme");
let th="white";
theme.addEventListener("click",function(){

 if(th==="white"){
 body.style.backgroundColor="rgb(253, 247, 247)"
 theme.innerHTML="dark"
 th = "dark";
 }
 else{
    body.style.backgroundColor="rgb(64, 61, 61)";
    theme.innerHTML="white"
    th = "white";
 }

});
