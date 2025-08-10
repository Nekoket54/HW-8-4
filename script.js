// // ЗАПАКОВКА

// const dog = {
//     name: 'Mango',
//     age: 3,
//     isHappy: true,
//   };
 
//   const dogJSON = JSON.stringify(dog);
//   console.log(dogJSON); // {"name":"Mango","age":3,"isHappy":true}



// // РОЗПАКОВКА

// const json = '{"name":"Mango","age":3,"isHappy":true}';


// const dog = JSON.parse(json);
// console.log(dog); // {name: "Mango", age: 3, isHappy: true}



//// hw

// //№1

// const json = '{"назва-книги": "48 законів влади","автор-книги": "Роберт Ґрін","рік-видання": "1998","жанр": "нон-фікшн"}'
// console.log(JSON.parse(json));


// //№2

// const names = document.querySelector('.name')
// const age = document.querySelector('.age')
// const form = document.querySelector('.form')

// form.addEventListener('submit',(event)=>{
//     event.preventDefault()
//     const info = `{
//         "name": "${names.value}",
//         "age": "${age.value}"
//     }`
//     const infoJSON = JSON.parse(info)
//     console.log(infoJSON);
// })


// console.log();



// //№4

// const json = [
//     '{"назва страви": "1","опис страви": "1","ціна": "1","інгредієнти": "1"}',
//     '{"назва страви": "2","опис страви": "2","ціна": "2","інгредієнти": "2"}',
//     '{"назва страви": "3","опис страви": "3","ціна": "3","інгредієнти": "3"}',
//     '{"назва страви": "4","опис страви": "4","ціна": "4","інгредієнти": "4"}'
// ]

// for (let i = 0; i < json.length; i++) {
// console.log(JSON.parse(json[i]));
// }




// //№5
// const fs = require('fs')
// fs.writeFileSync('movies.json',JSON.stringify([
//     {"назва фільму": "1","рік випуску": "1","режисер": "1","жанр": "1","актори": "1"},
//     {"назва фільму": "2","рік випуску": "2","режисер": "2","жанр": "2","актори": "2"},
//     {"назва фільму": "3","рік випуску": "3","режисер": "3","жанр": "3","актори": "3"},
//     {"назва фільму": "4","рік випуску": "4","режисер": "4","жанр": "4","актори": "4"}
// ], null, 2))


