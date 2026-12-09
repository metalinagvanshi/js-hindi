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
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//stack(primitive)-var declaare ka copy
// , heap (non primitive)-- heap memory declare as a reference  and chahnge in org value 
 let myYoutubename ="metalinagvanshidotcom"
let anotherYoutubename = myYoutubename

anothername ="chaiaurcode"
console.log(myYoutubename);
console.log(anothername);//original mai change nhi hoga kyuki stack memory mai copy ho gya tha
//heap
let UserOne = {
    email: "metali@google.com",
    upi: "user@ybl"
};

let userTwo = UserOne
userTwo.email = "hites@google.com"

console.log(UserOne.email);//org mai change ho gya  heap memory mai reference change ho gya
console.log(userTwo.email);
