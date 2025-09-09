// promise in java script


// const saveDb = (data) => {
//     return new Promise((resolve, reject) => {
//         let randomvalue = Math.floor(Math.random() * 5)
//         if (randomvalue > 2) {
//             resolve('Data was save on the db ');
//         } else {
//             reject('Data Was Not save onyou Db ');
//         }
//     })


// }




// saveDb("raju").then((resolve) => {
//     console.log("data is saved", resolve);
// }).catch((reject) => {
//    console.log('',reject);
// })


// New promise

// const promiseone = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         let result = false;
//         if (!result) {
//           resolve({ name: 'Raju sharm ', age: 15 })
//         } else {
//           reject('Smothing is Wrong ')
//         }
//     },1000)
// })


//  const solve = async () => {
//    try {
//      const value = await promiseone
//      console.log(value)
//    } catch (error) {
//      console.error(error)
//    }
//  }
// solve();

/// set intervel work every one second print the what is the wheter Today ...
// const run = () => {
//     setInterval(() => {
//         console.log('what is the wheter Today ');
//     },1000)
// }

// run()
// most ask in interview in javascript ..
// const p1  =  new Promise((resolve, reject) => {
//         setTimeout(() => {
//           resolve("p1 is resolve ..........")
//         }, 5000);
// })

// const p2 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("p2 is resolve ................")
//   },10000)
// })

// const solution = async () => {
//   let promise1 = await p1;
//   console.log('first printing the value ...');
//   console.log(promise1);

//   let promise2 = await p2;
//   console.log('second printing the value .... ');
//   console.log(promise2);
// }

// solution()


// fetch data

// const fetchdata = async (name) => {
//  try {
//   const response = await fetch(`https://api.github.com/users/${name}`)
//   const githubdetails =  await response.json()
//   console.log(githubdetails)
//  } catch (error) {
//    console.error(error);
//  }
// }


// fetchdata("devel");

/// This key word
// "use strict";
//console.log(this); // {} object because thiskeyword refer the gloable object and the globle obje is empty object so give the answer {} object


// const obj = {
//   name: "Raju ",
//   x: function() {
//       console.log(this);
//     }
// }
// obj.x()

// const obj2 = {
//   name: 'Raju ',
//   x: function () {
//     console.log(this.name)
//   },
// }
// obj2.x()

// const obj3 = {
//   name: "raju sharm ",
//   x: function () {
//   const y =   () => {
//       console.log(this) // nexical contest iska set ho gaya in sidet the normal function is set the lexical scope is the obj3  //output is obj3
//   }
//     y()
//   }
// }
// obj3.x()


// const obj4 = {
//   name: "raju sharma",
//   x: () => {
//     function raju() {
//      const m =  ()=> {
//         console.log(this);// obj4
//       }
//       m()
//     }
//     raju()
//   }
// }
// obj4.x();
// const method = async () => {
//   //  throw "it return the promise but not result "
//   return "rajusharma";
// }
// method().then((resolve) => {
//   console.log('promise is resolved ');
//   console.log(resolve);
// }).catch((reject) => {
//   console.log('promise is rejectd ');
//   console.log(reject);
// })

// const getnumber = () => {
//   return  new Promise((resolve, reject) => {
//     setTimeout(() => {
//       let random = Math.floor(Math.random() * 5) + 1;


//       if (random > 3) {
//         reject("this number is greter then three")
//       }
//       console.log(random);
//        resolve()
//       },1000)
//   })

// };

//  async function data() {
//    try {
//      // when the promise is rejected then not any next functioncall because then
//     // main thing is the when reject means --- get a error so when get a error  then try block destroy ..

//      await getnumber()
//      await getnumber()
//      await getnumber()
//      await getnumber()
//      await getnumber()
//    } catch (error) {
//     console.log(error);
//   }
//    const name = "raju sharm ";
//    console.log(name);
//  }
//  data()

// const jsondat = '{"raju":"this is my name ", "age":18}'
// console.log(JSON.parse(jsondat));

// const data = {
//   name: "raju",
//   age:18
// }
// /// stringify is used to change the string to json formate ...
// console.log(JSON.stringify(data));

const url = 'https://uselessfacts.jsph.pl/api/v2/facts/random';

const fetchdata = async() => {
try {
    const response = await fetch(url)
    const data = await response.json();
    console.log(data.text);
} catch (error) {
  console.error(error);
    }
}

fetchdata()
