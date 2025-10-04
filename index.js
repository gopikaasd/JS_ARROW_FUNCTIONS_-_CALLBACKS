// //JS Arrow Functions

// const greet = (name) => {
//     console.log("Good Morning," + name);
// }


// //JS CallBacks

// const greetArrow = (name, callBack) => {
//     callBack(name);
// }
// let studentName = "Gopika";
// greetArrow(studentName, greet);




function hello(msg) {
    console.log(msg);
}


function helloAndSayHi(message,callback) {

    //console.log(message);
    callback(message); //hello function

}
let messageFromMe="Hi from Gopika";
helloAndSayHi(messageFromMe,hello);