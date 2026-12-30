//Premitive data types

//const { captureOwnerStack } = require("react");

// 7 types string ,number,boolean,undefined,null,symbol,bigInt //immumtable
const score =100
const scoreValue = 102.3
const isLogedIn = false
const outsideTemp = null
let userEmail;
const id = Symbol('123')
const anotherId = Symbol("123")
// console.log(id === anotherId)//there reference are different but valuues same we get false
//console.log(id == anotherId)
const bigInt = 15478993993999e77 //we can keep last n with out bigInt 


//Reference (Non premitive)
// Array , object ,functio
const cric = ["virat" ,"ABD" , "GAYLE"]; //Array
 let myObj = { //object
    name : "sasi",
    age :22
 }
 const myFunction = function(){
    console.log("hello sasi")
 }

//types
console.log(typeof cric)

//Return type of variables in JavaScript
// 1) Primitive Datatypes
//        Number => number
//        String  => string
//        Boolean  => boolean
//        null  => object
//        undefined  =>  undefined
//        Symbol  =>  symbol
//        BigInt  =>  bigint

// 2) Non-primitive Datatypes
//        Arrays  =>  object
//        Function  =>  function
//        Object  =>  object

console.log("hello")

//    //
//memories //stack and heap
//stack(premitive) heap(non-premitive)
let myFavplayer = "kohli"
let anothername = myFavplayer
anothername  = "virat"
console.log(myFavplayer)
console.log(anothername) //duplicate in stack we are copying

let userOne ={ //heap
   email:"sasi@gmail.com",
   upi:"user@ybl"
}
let userTwo = userOne
userTwo.email = "vattam@gmail.com"
console.log(userOne.email);
console.log(userTwo.email)