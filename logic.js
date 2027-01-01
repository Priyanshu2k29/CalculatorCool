let n1=document.querySelector("#n1")
let n2=document.querySelector("#n2")
let n3=document.querySelector("#n3")
let n4=document.querySelector("#n4")
let n5=document.querySelector("#n5")
let n6=document.querySelector("#n6")
let n7=document.querySelector("#n7")
let n8=document.querySelector("#n8")
let n9=document.querySelector("#n9")
let n0=document.querySelector("#zero")

let inputs=document.querySelectorAll("#n1, #n2, #n5, #n3, #n4, #n6, #n7, #n8, #n9, #n0, #dot, #plus, #min, #mul, #div, #perc, #pow")

let dot=document.querySelector("#dot")
let equal=document.querySelector("#equal")
let plus=document.querySelector("#plus")
let minus=document.querySelector("#min")
let mul=document.querySelector("#mul")
let div=document.querySelector("#div")
let perc=document.querySelector("#perc")
let pow=document.querySelector("#pow")
let ac=document.querySelector("#ac")
let back=document.querySelector("#back")

let exp=document.querySelector("#expression")
let res=document.querySelector("#result")
res.innerText=""
exp.innerText=""
// FUNCTION OF AC
// DONE
ac.onclick=()=>{
    exp.innerText=""
    res.innerText=""
    Expression=""
}

// FUNCTION OF BACK
// done
back.onclick=()=>{
     let e=exp.innerText
     exp.innerText=e.slice(0,e.length-1)
}

// FUNCTIONS OF NUMBERS
// done
n0.onclick=()=>{exp.innerText=exp.innerText+0;}
n1.onclick=()=>{exp.innerText=exp.innerText+1;}
n2.onclick=()=>{exp.innerText=exp.innerText+2;}
n3.onclick=()=>{exp.innerText=exp.innerText+3;}
n4.onclick=()=>{exp.innerText=exp.innerText+4;}
n5.onclick=()=>{exp.innerText=exp.innerText+5;}
n6.onclick=()=>{exp.innerText=exp.innerText+6;}
n7.onclick=()=>{exp.innerText=exp.innerText+7;}
n8.onclick=()=>{exp.innerText=exp.innerText+8;}
n9.onclick=()=>{exp.innerText=exp.innerText+9;}
dot.onclick=()=>{exp.innerText=exp.innerText+'.';}

// FUNCTIONS OF OPERATORS
// DONE
plus.onclick=()=>{exp.innerText=exp.innerText+'+';}
minus.onclick=()=>{exp.innerText=exp.innerText+'-';}
mul.onclick=()=>{exp.innerText=exp.innerText+'*';}
div.onclick=()=>{exp.innerText=exp.innerText+'/';}
pow.onclick=()=>{exp.innerText=exp.innerText+'**';}
perc.onclick=()=>{exp.innerText=exp.innerText+'%';}

// FUNCTION OF EQUAL
// done
equal.onclick=()=>{
    try{res.innerText=eval(exp.innerText)}
    catch{alert("Invalid Expression")}
}