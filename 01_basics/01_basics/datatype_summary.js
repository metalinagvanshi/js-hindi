//prmitive

// 7 datatype-string,num,null,undefined,symbol,boolean ,bigint(scintific values)


const score = 100 //lang not define 
const scorevalue = 100.7
const isLoggedIN = false
const outsideTemp = null
let useremail;

const id = Symbol('1234')
const anotherId = Symbol('1234')
console.log(id === anotherId);
const bigint = 13842759823759835n

//reference type non primitive--direct reference allocate 
//arrays ,objects,functions these r in non primitive 

const heros =["salman", " sdharuk", "metali"]//array

let myObj=
{
    name : "krish",
    age: 33,
}//obj

const myFunction = Function()
{
    console.log("hello world");   
}
