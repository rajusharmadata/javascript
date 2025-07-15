 // how to work  the reference on javascript
// example of the muttable - means value ko change kar sakte hai

// var Arr = ["Raju",5,'k'];
// var CopyArr = Arr;

// console.log(Arr);
// console.log(CopyArr.pop());
// console.log(Arr)
// console.log(CopyArr)


// how to make in muttable
// use the spread operator

// let raju = [4,"78","raju kumar "]
// let copyRaju = [...raju]
// // console.log(copyRaju)
// copyRaju.pop();
// console.log(copyRaju)
// console.log(raju)


// Desturching in javascript

let arr = [23,"Raju",function(){
  console.log("Hello")
}]


let [age,raju,fun] = arr;
// console.log(age,raju,fun);
// age.pop(); // This line occure error why becauser i take  a age  variable not a arr so not apply any type of the function
// console.log(age);
// console.log(arr);


// map and filter
// map and filiter dono hi javascript ke ander ek method hote hai jo ki array pe apply hote hai
// jab ham inka use karte hai to hame ye kuch value return karte hai

// example

// let studentmarks = [45,35,535,20,53,53,634,53,43];
// let Greterthan30 = studentmarks.map((el)=>{
//   return el-30;
// })

// let ans = Greterthan30.map(element => {
// if(element>=0){
//   return "pass";
// }else{
//   return "fail"
// }
// });

// // console.log(Greterthan30);
// console.log(ans);


// filter

let Arr = [

    {name:"RAJU",gender:"male"},
    {name:"Shital",gender:"female"},
    {name:"Ranjan",gender:"male"},
    {name:"Ravi",gender:"male"}


]

// console.log(Arr)
let ans = Arr.filter((el)=>{
 return el.gender==="male"
})

console.log(ans)
