/*==================================== Question No 1 =========================================
forEach is used for showing data on dom /console
======================================= Answer =====================================*/
// let fruits = ['apple','banana','grpaes'];
// let display = document.getElementById('ul');
// fruits.forEach((item)=> display.innerHTML = display.innerHTML + `<li>${item}</li>`)
/*==================================== Question No 2 =========================================
Object.groupBy() array k data ko catageory k hisab sy alg alg krta hy
======================================= Answer =====================================*/

//  let obj = [
//     {name : 'Ikram',
//         designation : 'developer'
//     },
//     {name : 'Mubeen',
//         designation : 'soldier'
//     },
//     {name : 'Nadeem',
//         designation : 'Teacher'
//     },
//     {name : 'Rtas',
//         designation : 'designner'
//     },
//     {name : 'Ilyas',
//         designation : 'developer'
//     },
//     {name : 'Saqi',
//         designation : 'developer'
//     },
//  ]
//  console.log(obj)
// //  let sep = Object.groupBy(obj,(sep)=>{
// //     return sep.designation == 'developer'
// //  })
// //  console.log(sep)
// let sep = {
//     developer : [],
//     other : []
// }
// for(let i = 0;i < obj.length;i++){
//     // console.log(obj[i]) 
//     if(obj[i].designation == 'developer'){sep.developer.push(obj[i])}
//     else{
//         sep.other.push(obj[i])
//     }
// }
// console.log(sep)
/*==================================== Question No 3 =========================================
Object.entries, keys and values
======================================= Answer =====================================*/
// let obj = {
//     name : 'Ali',
//     age : 23,
//     designation : 'developer'
// }

// // let ans = Object.entries(obj); 
// // let ans = Object.values(obj) 
// let ans = Object.keys(obj)
// console.log(ans)
/*==================================== Question No 4 =========================================
Object.freeze()
======================================= Answer =====================================*/
// let obj = {
//     name : 'Ali',
//     age : 23
// }
// obj = Object.freeze(obj);
// obj.name = 'Ilyas'
// delete obj.age
// console.log(obj)
/*==================================== Question No 5 =========================================
object.seal()
======================================= Answer =====================================*/
// let obj = {
//     name : 'ali',
//     age : 23
// }
// obj = Object.seal(obj)
// console.log('origional ',obj)
// obj.name = 'ikram';
// delete obj.age
// console.log(obj)

/*==================================== Question No 6 =========================================
Object.is()
======================================= Answer =====================================*/
// let a = '5';
// let b = '5';
// console.log(Object.is(a,b))
/*==================================== Question No 7 =========================================
currying function
======================================= Answer =====================================*/
// let fun = (a)=>{
//     return function(b){
//         return function(c){
//             return function(d){
// console.log(a + b + c + d)
//             }
//         }
//     }

// }
//  fun(2)(3)(4)(7);

/*==================================== Question No 8 =========================================
addEventListener
======================================= Answer =====================================*/
// let btn = document.getElementById('btn');
// function abc(){
//     console.log('hello')
// }
// btn.addEventListener('click',abc)
/*==================================== Question No 9 =========================================
call()
======================================= Answer =====================================*/
// let obj = {
//     name : 'Ali',
//     age : 33,
//     designation : 'developer'
// }

// function testing(city){
//     console.log(`My name is ${this.name}, my age is ${this.age}, i am web ${this.designation} and
//         i belong ${city}`)

// }
// testing.call(obj,'karachi')
/*==================================== Question No 10 =========================================
apply()
======================================= Answer =====================================*/
// let obj = {
//     city : 'karachi'
// }
// function abc(name,designation){
//     console.log(`My name is ${name}, i am ${designation} developer and i am from ${this.city}`)
// }
// abc.apply(obj,['Aziz','developer'])
/*==================================== Question No 11 =========================================
bind()
======================================= Answer =====================================*/
// let obj = {
//     name : 'Ali'
// }
// function testing(age,designation){
//     console.log(`My name is ${this.name} , my age is ${age} and 
//         my  designation is ${designation}`)
// }

// let ans = testing.bind(obj,30,'developer')
// ans()
/*==================================== Question No 12 =========================================
arithemetic operators 
======================================= Answer =====================================*/
// arithemetic operators 
// *,+,-,/,
// %
// exponentiation opertor ** 
// ++,-- 
// these are all called arithemetic operators
/*==================================== Question No 13 =========================================
replace and replaceAll
======================================= Answer =====================================*/
// let str = 'hello';
// // let ans = str.replace('l','z');
// let ans = str.replaceAll('l','z')
// console.log(ans)

// let stri = 'what is your name , my name is Ali';
// console.log(stri.replaceAll('name','intro'))

// let arr = ['mango','banana','mango','grapes']
// console.log(arr.replace('mango','dates'))
/*==================================== Question No 14 =========================================
indexOf and lastIndexOf
======================================= Answer =====================================*/
// let str = 'hello';
// console.log(str.indexOf('l'))
// console.log(str.lastIndexOf('l'))

// let arr = ['apple','banana','mango','apple','mango']
// console.log(arr.indexOf('apple'));
// console.log(arr.lastIndexOf('apple'));
// console.log(arr.indexOf('guava'))
/*==================================== Question No 15 =========================================
functioin types
======================================= Answer =====================================*/
// function types
// 1. built in function like Math.round()
// 2. custom function 
// function abc(){
//     console.log('hello')
// }
// abc()
/*==================================== Question No 16 =========================================
calculation /concatenation 
======================================= Answer =====================================*/
// let a = 5;
// let b = '10';
// console.log(a + b)
// console.log(a * b)

// js starting date january 1,1970 midnight
/*==================================== Question No 17 =========================================
innerHtml apply tags 
innerText and textContent return text with tags
======================================= Answer =====================================*/
// let headingOne = document.getElementById('headingOne').innerHTML;
// let headingTwo = document.getElementById('headingTwo');
// let headingThree = document.getElementById('headingThree');
// // headingOne.innerHTML = 'what is your name <br/> my name is Ali<br/> and i am student';
// // headingTwo.innerText = 'what is your name <br/> my name is Ali<br/> and i am student';
// // headingThree.textContent = 'what is your name <br/> my name is Ali<br/> and i am student'
// console.log(headingOne)
// console.log(headingTwo.innerText)
// console.log(headingThree.textContent)
/*==================================== Question No 18 =========================================
querySelector and querySelectorAll
======================================= Answer =====================================*/
// let ul = document.getElementById('ul');
// console.log(ul.querySelector('li'))
// console.log(ul.querySelectorAll('li'))
// let all = ul.querySelectorAll('li');
// console.log('all ',all)
// for(let i = 0; i < all.length;i++){
//     // console.log(all[i].innerHTML)
//    all[i].style.color = 'red'
// }
/*==================================== Question No 19 =========================================
DOM
======================================= Answer =====================================*/
// dom is bridge between our js file and web page , when webpage loads dom is created 
// automatically, we can add,or remove any text,attributes or we can style any element 
// html by js using document 

// first level of dom is document 
// second level of  html 
// third level of head and body 

//document node 
// document is document node we can access any thing by using document.getElementbyId 
  
// parent node 
// i have a div and inside div i have p, h1,span ect , div is parent nodes 
// p,h1,span are child nodes 
// p,h1,span are siblings
/*==================================== Question No 20 =========================================
NaN
======================================= Answer =====================================*/
// let a = 5;
// let b = 'hello';
// let ans = a / b;
// console.log(ans)
/*==================================== Question No 21 =========================================
createElement, createTextNode and appenChild
======================================= Answer =====================================*/
/* let div = document.getElementById('div');
let heading = document.createElement('h1');
let headingText = document.createTextNode('i am heading');
heading.appendChild(headingText);
div.appendChild(heading) */
/*==================================== Question No 22 =========================================
.focus()
======================================= Answer =====================================*/
// let input = document.getElementById('input').focus();

/*==================================== Question No 23 =========================================
location.reload()
======================================= Answer =====================================*/
// let btn = document.getElementById('btn')
// function loadin(){
//     location.reload()
//     alert('i am loading')
// }
// btn.addEventListener('click',loadin)
/*==================================== Question No 24 =========================================
.trim()
======================================= Answer =====================================*/
// let str = ' hello   my      lesson ';
// console.log(str.length)
// let ans = str.trim();
// console.log(ans.length);
// let ans2 = str.replace(/\s+/g,'')
// console.log(ans2.length)
/*==================================== Question No 25 =========================================
.flat()
======================================= Answer =====================================*/
/* let arr = [1,2,[3,4,[5,6,[7,8]]]];
console.log(arr)
let ans = arr.flat(Infinity);
console.log(ans) */
/*==================================== Question No 26 =========================================
eval string ko bhe code ki trhan daikhta hy
======================================= Answer =====================================*/
/* let a = 5;
let b = 3;
let c = 10;
console.log(eval('a + b + c'))
eval("console.log('Hello World')")
eval("console.log('what is your name')") */
/*==================================== Question No 27 =========================================
falsy values 
the values that behave like fals in if condition 
======================================= Answer =====================================*/
//falsy values 
// 0,'',false, undefined,null NaN 
//the values that behave in if condition like false are called falsy values 
// only six values are false in js
// if(false){
//     console.log('i am not falsy values')
// }
// else{
//     console.log('i am falsy values')
// }
/*==================================== Question No 28 =========================================
onmouseout() and onmouein()
======================================= Answer =====================================*/
// let img = document.getElementById('img');
// function outing(){
//     console.log('mouse is outed')
// }

// function inning(){
//     console.log('mouse in inned')
// }
/*==================================== Question No 29 =========================================
onfoucs and onblur
======================================= Answer =====================================*/
// function one(){
//     console.log('on foucus')
// }

// function two(){
//     console.log('on blur')
// }
/*==================================== Question No 30 =========================================
previousElementSiblings and nextElementSibling
======================================= Answer =====================================*/
// let center = document.getElementById('center');
// console.log(center.previousElementSibling);
// console.log(center.nextElementSibling)
/*==================================== Question No 31 =========================================
localStorage
======================================= Answer =====================================*/
// let button = document.getElementById('btn');
// function testing(){
//     let obj = {
//         name : 'ali',
//         age : 23,
//         city : 'karachi'
//     }
//     console.log(obj)
//     let objJson = JSON.stringify(obj);
//     console.log(objJson)
// localStorage.setItem('myObject',objJson)
// // second obj 
// let secondObject = {
//     brand : 'honda',
//     type : 'bike',
//     color : 'red'
// }
// let stringSecondObject = JSON.stringify(secondObject);
// localStorage.setItem('mySecondObject',stringSecondObject)
// }
// button.addEventListener('click',testing)

// function getData(){
//     let data = localStorage.getItem('myObject');
//     console.log('i got data ',data)
//     let parseDat = JSON.parse(data);
//     console.log('parse date ', parseDat)
// }

// function remvoeData(){
//     localStorage.clear('myObject')
//     alert('data removed')
// }
/*==================================== Question No 32 =========================================
className and classList
======================================= Answer =====================================*/
// function classNaming(){
//     let heading = document.getElementById('heading');
//     heading.className = 'my'
// }

// adding
// let heading = document.getElementById('heading')

// function adding(){
//     heading.classList.add('my')
// }

// function removing(){
//     heading.classList.remove('my')
// }

// function toggling(){
//     heading.classList.toggle('my')
// }
/*==================================== Question No 33 =========================================
.setAttribute,getAttribute, hasAttribute, removeAttribute, attributes.length
======================================= Answer =====================================*/
// let heading = document.getElementById('heading');
// console.log(heading)
// console.log(heading.attributes.length)
// console.log(heading.hasAttribute('class'))
// heading.setAttribute('class','myheading')
// console.log(heading.attributes.length)

// console.log(heading.getAttribute('class'))
// heading.removeAttribute('class')
// console.log(heading)
/*==================================== Question No 34 =========================================
.toFixed and Math.PI
======================================= Answer =====================================*/
// let num = 23.567978978;
// console.log(num.toFixed(1))

// console.log(Math.PI)
/*==================================== Question No 35 =========================================
number to string
======================================= Answer =====================================*/
// let num = 876786;
// console.log(num,typeof num)
// // let str = num.toString(); 
// // let str = num + ''; 
// let str = String(num)
// console.log(str,typeof str)
/*==================================== Question No 36 =========================================
string to number data type converting
======================================= Answer =====================================*/
/* let str = '21.67899';
console.log(str,typeof str)
// let num = +(str); 
// let num = Number(str) 
// let num = parseInt(str) 
let num = parseFloat(str)
console.log(num,typeof num) */
/*==================================== Question No 37 =========================================
number rounding by ceil,round and floor
======================================= Answer =====================================*/
// let number = 23.067;
// console.log(number)
// // let ans = Math.round(number); 
// // let ans = Math.floor(number) 
// let ans = Math.ceil(number)
// console.log(ans)
/*==================================== Question No 38 =========================================
Math.random()
======================================= Answer =====================================*/
// let num = Math.ceil(Math.random() * 2);
// console.log(num)
/*==================================== Question No 39 =========================================
Math.sqrt()
======================================= Answer =====================================*/
// let num = 9;
// console.log(Math.sqrt(num))
/*==================================== Question No 40 =========================================
Math.abs()
======================================= Answer =====================================*/
// let num = -8868686.789;
// console.log(num) 
// let ans = Math.abs(num);
// console.log(ans)
/*==================================== Question No 41 =========================================
ternary operator / short of if/else statement
======================================= Answer =====================================*/
// let age = 10;
// let ans = (age > 20) ?('eligible'): ('not eligible');
// console.log(ans)
/*==================================== Question No 42 =========================================
data types
======================================= Answer =====================================*/
//primitive data type 
// having only single value 
// string 
// let str = 'ac';
// //number
// let num = 3425;
// // boolean 
// let isEligible = false;
// // undefined 
// let age ; 
// // null 
// let city = null ;
// // bigInt 
// let n = 897897890780980n ;
// //symbol 
// let sym = Symbol('id')


// non-primitive data type 
// having multiple values 
//like arrays and object and functions are non-primitve data type 
/*==================================== Question No 43 =========================================
date
======================================= Answer =====================================*/
// let current = new Date();
// current.setMonth(12)
// current.setHours(8)
// console.log(current);
// console.log(current.getTime());
// console.log(current.getHours());
// console.log(current.getDay());
// console.log(current.getMonth());
// console.log(current.getFullYear());
// console.log(current.getSeconds());
// console.log(current.getMilliseconds());
// console.log(current.toLocaleDateString());
// console.log(current.toLocaleTimeString())
// console.log(current.toLocaleString())

/*==================================== Question No 44 =========================================
promise is an Object in javascript that is used to handle asynchronous tasks like api calling 
new Promise we pass an executor function that takes two paramters resolve and reject 
if promise succeed resolve run else reject run 
we get the result of promise in then and .catch , if pass we get result in .then else 
    we get result in catch
======================================= Answer =====================================*/
// let promise = new Promise((resolve,reject)=>{
//     let number = prompt('enter number');
//     if(number % 2 == 0){
//         resolve('promise resolved successfully')
//     }
//     else {
//         reject('promise rejected')
//     }
// })
// .then((pass)=>console.log(pass))
// .catch((fail)=>console.log(fail))
/*==================================== Question No 45 =========================================
async await 

======================================= Answer =====================================*/
// let testing = async()=>{
//     let url = 'https://jsonplaceholder.typicode.com/users';
//     let data = await fetch(url);
//     let jsonData = await data.json();
//     console.log(jsonData)
//     // console.log(data)
// }
// testing()

// let testing = async ()=>{
//     let url = 'https://jsonplaceholder.typicode.com/users'; 
//     let data = await fetch(url);
//     let jsonData = await data.json();
//     console.log(jsonData)
// }
// testing()


// function testing(){
//     let url = 'https://jsonplaceholder.typicode.com/users';
//     fetch(url)
//     .then((ans)=> ans.json())
//     .then((show)=>{
//         console.log(show)
//         displaying(show)
//     })
//     .catch((error)=>console.log(error))
// }
// testing()

// function displaying(d){
//     let ul = document.getElementById('ul');
//     ul.innerHTML = d.map((item)=>{
//         return `<li>${item.id} ${item.name}</li>`
//     }).join('')
// }
/*==================================== Question No 46 =========================================
axios
======================================= Answer =====================================*/
//  async function abc(){
//     let url = 'https://jsonplaceholder.typicode.com/users';
//     try{
// let data = await axios.get(url)
// console.log(data.data)

//     }
//     catch(error){
//         console.log(error)

//     }
// }
// abc()
/*==================================== Question No 47 =========================================
math.pow and exponentiation operator
======================================= Answer =====================================*/
// let num = 2;
// let need = 3;
// // console.log(Math.pow(num,need)) 
// console.log(need**need)
/*==================================== Question No 48 =========================================
calling the variable and function in js file before declaration is called hoisting in js 
var and traditional function is hoisted and 
let , const and arrow function are not hoisted they create an referrence error that is 
called temporal dead zone 
======================================= Answer =====================================*/
// console.log(age)
// var age = 34 
// let age = 44; 
// const age = 33;
/*==================================== Question No 49 =========================================
accessing any property of in such object that is not defined , creates error
we handle this error using optional chaining 
======================================= Answer =====================================*/
// let obj = {
//     name : 'ali',
//     info : {
//         city : 'karachi'
//     }
// }
// // let ans = obj.info.tehsil;
// let ans = obj?.abc?.city;
// console.log(ans)
/*==================================== Question No 50 =========================================
OOP Object oriented programming 
it is an object,inside this object we write data and function/mehtods together
//object 
//class 
//inheritence 
//encapsulation 
//polymorphism 
//abstraction
======================================= Answer =====================================*/
// object 
// let obj = {
//     name : 'ali',
//     age : 23, 
//     info : function(){
//         console.log(`my name is ${this.name} and my age is ${this.age}`)
//     }

// }
// obj.info()
/*==================================== Question No 51 =========================================
class in oop
======================================= Answer =====================================*/
// class user {
    
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//         this.city = 'karachi'

//     }
//     info(){
//         console.log(`My name is ${this.name} and my age is ${this.age} and 
//             i am from ${this.city}`)
//     }
// }
// let ans = new user('Ali',33)
// ans.info()
/*==================================== Question No 52 =========================================
inheritence in oop
======================================= Answer =====================================*/
// class User {
//     constructor(name,age){
//         this.name = name;
//         this.age = age
//     }
// }

// class student extends User {
//     constructor(name,age,city){
//         super(name,age);
        
//         this.city = city

//     }
//     info(){
//         console.log(`my name is ${this.name} , i am ${this.age} old and 
//             i am from ${this.city}`)
//     }
// }
// let ans = new student('ali',44,'karachi')
// ans.info()
/*==================================== Question No 53 =========================================
encapsulation 
hiding private data and accessing it by specific method is called encapsulation 
======================================= Answer =====================================*/
// class BankAccount {
//     #balance = 0;
//     //deposit
//     deposit(amount){
//         return this.#balance = this.#balance + amount
//     }
// // withdraw
// withDraw(amount){
//     if(this.#balance >= amount){
//         return this.#balance = this.#balance - amount
//     }
//     else{
//         alert('you have insufficient balance')
//     }

// }
//     getBalance(){
//         return this.#balance
//     }
// }
// let ans = new BankAccount()
// ans.deposit(100);
// ans.withDraw(508)
// console.log(ans.getBalance())
/*==================================== Question No 54 =========================================
polymorphism
======================================= Answer =====================================*/
// class Animals {
//     speak(){
//         console.log('animals are sleeping')
//     }
// }
// // cats
// class Cats extends Animals {
//     speak(){
//         console.log('cats are catching mouse')
//     }
// }
// //dogs
// class Dogs extends Animals {
//     speak(){
//         console.log(`dogs are barking`)
//     }
// }
// let ans = new Animals();
// let b = new Cats();
// let c = new Dogs();
// ans.speak();
// b.speak();
// c.speak()
/*==================================== Question No 55 =========================================
the function that calls itself inside itself till condition is not fulfilled 
is called recursion funciton 
======================================= Answer =====================================*/
// function abc(){
//     let input = prompt('enter text');
//     if(input == ''){
//         abc(input)

//     }
//     console.log(input)
// }
// abc()


// function testing(n){
//     if(n <=0){
//         console.log('done')
        
//     }
//     else{
//         testing(n - 1)
//     }
// console.log(n)
// }
// testing(5)
/*==================================== Question No 56 =========================================
closure function 
that function that remembers its parents scope even parents's execution is finished 
but it remember it scope after execution finishing
======================================= Answer =====================================*/
// function parent(){
//     let count = 0;
//     return function(){
//         count++;
//         console.log(count)
//     }
// }
// let ans = parent();
// ans();
// ans();
// ans()
/*==================================== Question No 57 =========================================
hof 
======================================= Answer =====================================*/
// function addition(a,b){
//     return a + b
// }

// function multiplication(a,b){
//     return a *b
// }

// function main(cb,m,n){
// return cb(m,n)
// }
// // let ans = main(addition,5,10) 
// let ans = main(multiplication,5,10)
// console.log(ans)
/*==================================== Question No 58 =========================================
split,join and .at
======================================= Answer =====================================*/
// let str = 'what is your name';
// let arr = str.split(' ');
// console.log(arr)
// let newStr = arr.join(' ');
// console.log(newStr)

//at 
// let arr = ['aslam','mubeen','haider'];
// console.log(arr.at(-1))
/*==================================== Question No 59 =========================================
use strict and non-strict
======================================= Answer =====================================*/
// 'use strict';
// 'use non-strict'
// x = 10;
// console.log(x)

// console.log(this)
/*==================================== Question No 60 =========================================
this always refers to the object where it is defined
if we call thsi in global scope this returns window object
======================================= Answer =====================================*/
// let obj = {
//     name : 'Ali',
//     age : 23,
//     designation : 'developer',

//     info : function(){
//         console.log(`my name is ${this.name} my age is ${this.age} and 
//             my designation is ${this.designation}`)

//     }
// }
// obj.info()
/*==================================== Question No 61 =========================================
includes
======================================= Answer =====================================*/
// let arr = ['apple','banana','grapes']
// console.log(arr.includes('appleh'))
// let str = 'my name'
// console.log(str.includes('y'))
/*==================================== Question No 62 =========================================
.toSorted() and comparison operator
======================================= Answer =====================================*/
// let arr = [44,11,1,777,3,5,9]
// let ans = arr.toSorted((a,b)=> b - a);
// console.log(ans)
// console.log(arr)
/*==================================== Question No 63 =========================================

======================================= Answer =====================================*/
// let obj = {
//     name : 'ali',
//     city : 'karachi'
// }
// function a(designation){
//     console.log(`my name is ${this.name} and my city is ${this.city} and i am ${designation}`)
// }
// a.call(obj,'developer')

// let place = {
//     city : 'karachi'
// }
// function b(name){
//     console.log(`my name is ${name}, i am from ${this.city}`)
// }
// b.apply(place,['aziz'])

//bind
// let place = {
//     city : 'karachi'
// }
// function c(name){
//     console.log(`my name is ${name} and i am from ${this.city}`)
// }
// let ans = c.bind(place,'Ali')
// ans()


/*==================================== Question No 64 =========================================
currying funciton 
======================================= Answer =====================================*/
// function main(a){
//     return function(b){
//         return function(c){
//             return a + b + c
//         }
//     }
// }
// let ans = main(5)(10)(800)
// console.log(ans)
/*==================================== Question No 65 =========================================
Object.is()
======================================= Answer =====================================*/
// let a = 4;
// let b = '4'
// console.log(Object.is(a,b))
/*==================================== Question No 66 =========================================
object.seal and object.freeze
======================================= Answer =====================================*/
// let obj = {
//     name : 'Ali',
//     age : 23
// }
// obj= Object.freeze(obj);
// obj.name = 'ikram'
// delete obj.age ;
// obj.city = 'karachi'
// console.log(obj)

// let obj = {
//     name : 'Ali',
//     age : 23
// }
// console.log(obj)
// obj= Object.seal(obj);
// obj.name = 'ikram'
// delete obj.age ;
// obj.city = 'karachi'
// console.log(obj)
/*==================================== Question No 67 =========================================
object.key,values and entries
======================================= Answer =====================================*/
// let obj = {
//     name : 'Ali',
//     age : 23
// }
// console.log(Object.keys(obj));
// console.log(Object.values(obj));
// console.log(Object.entries(obj))
/*==================================== Question No 68 =========================================

======================================= Answer =====================================*/
let obj = [
    {
        name : 'Ali',
        designation : 'developer'

    },
    {
        name : 'Nbeel',
        designation : 'soldier'

    },
    {
        name : 'saqib',
        designation : 'developer'

    },
    {
        name : 'Owais',
        designation : 'doctor'

    },
    {
        name : 'yaseen',
        designation : 'postman'

    },
    {
        name : 'Niaz',
        designation : 'developer'

    },
]
console.log(obj)

// let sep = Object.groupBy(obj,(alone)=>{
//     return alone.designation == 'developer'
// })

// console.log(sep)
let sep = {
    a : [],
    b : []
}

for(let i = 0;i < obj.length;i++){
    if(obj[i].designation == 'developer'){
        sep.a.push(obj[i])
    }
    else{
        sep.b.push(obj[i])
    }
}
console.log(sep)
