// console.log("value of 1 is:0");
// console.log("value of 1 is:1");
// console.log("value of 1 is:2");
// console.log("value of 1 is:3");
// console.log("value of 1 is:4");

// for(var i = 0; 1<5; i++){
//     console.log("value of 1 is:" + i);
// }

// console.log("-----------------------------------")

// // for in
// var person = {
//     firstName:"Sali",
//     lastName:"Nikqi",
//     age:14
// };
// var text = '';

// var z;

// for(z in person){
//     text = text + person[z] + " "
// }

// console.log(text)

console.log("---------------------------------")

// for of

var names = ['Etnik','Sali','Andi'];
var y;

for(y of names){
    console.log(y)
}

var txt = "Javascript";
var l;
for(l of txt){
    console.log(l);
}





// while loop
var j = 0;
while(j<5){
    j = j+1;
    console.log(j);
}



var i = 0;
do{
    i=i+1;
    console.log(i)
}while(i<5)

// -------------
var students = ['Emire','Diellor','Princ','Bakir','Veron'];
// for(i=0;i<students.length;i++){
//     console.log(students[i])
// }

var names_input = document.getElementById("names_input");
var btnAdd = document.getElementById("btnAdd");
var btnShow = document.getElementById("btnShow");

btnAdd.onclick = function(){
    students.push( names_input.value);
}

btnShow.onclick = function(){
    for(var i = 0;i<students.length;i++){
        console.log(students[i])
    }  
}