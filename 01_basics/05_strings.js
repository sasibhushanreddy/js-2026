//concetenation
const name = "sasi"
const repoCount = 4
console.log(name + repoCount + " value") // we use this in modern days
console.log(`my name is ${name} and my repo count is ${repoCount}`)
// OTHER way of declaratrion of array
const gameName = new String("bhushan")
console.log(gameName)
console.log(gameName[1]);
console.log(gameName.__proto__) // it is used to access the prototype
console.log(gameName.length) //to find length of string

/////2. What exactly is a prototype?
//Think of a prototype as a parent object that provides ready-made methods and properties.For example, strings can use methods such as:
//- toUpperCase()
//- toLowerCase()
//- charAt()
//- includes()
console.log(gameName.toUpperCase())
console.log(gameName.charAt(3))
console.log(gameName.indexOf('s'))
console.log(name.indexOf('s'))

//Sub string

const newString =gameName.substring(0,4)
console.log(newString)

//slice
 const anotherString = gameName.slice(0,5)
 console.log(anotherString)  
 //SLice count negative from end
 const nextString = gameName.slice(-6,4)
 console.log(nextString)

//trim() it is used to remov spaces 

const nextStringOne = "  sasi  bhushan   "
console.log(nextStringOne)
console.log(nextStringOne.trim())
//Replace
const email = "sasi94@gmail.com"
console.log(email.replace('94','49'))

console.log(email.includes('asi')) // if presentr it give true other wise false 
console.log(email.includes('ias')) //false

//To split strings
const str = "vattam sasi bhushan reddy"
const words =str.split(' ')
console.log(words[3]) //it give reddy 
 const chars = str.split(' ')
 console.log(chars[3])

 const strCopy = str.split(' ')
 console.log(strCopy)

 const str1 = "Hello World";

console.log(str1.startsWith("Hello")); // true
console.log(str1.endsWith("World"));   // true
console.log(str1.repeat(2));           // Hello WorldHello World
console.log(str1.concat(" Sasi"));     // Hello World Sasi