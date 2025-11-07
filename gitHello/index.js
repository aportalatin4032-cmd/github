let book = {
    title: "javascript essentials",
    author: "mary jane",
    pages: 340,
    publisher: "tech book",
    read: function() {
        console.log("reading" + this.title  +  "by"  +  this.author);
    }
}
console.log("title", book.title);
console.log("author", book.author);
book.read();


// class Person {
//     constructor(name) {
//         this.name = name;
//     }
//     greeting(){
//         alert('Hi! I\`m` + this.name + '.')
//     }
// }

class car {
    constructor(brand, model, year){
        this.brand = brand;
        this.model =  model;
        this.year = year;
    }
    displayInfo(){
        console.log(`${this.brand} ${this.model} (${this.year})`);
    }
}
let mycar = new car("toyota", "corolla", 2025);
mycar.displayInfo();



