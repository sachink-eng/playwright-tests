/*interface person {
    name: string;
    age: number;
}

let student : person = {
    name: "John",
    age: 17
}

console.log(student.name,student.age);

interface employee{
    eid: number;
    edepartment: string;
    ename: string;
}

let emp : employee = {
    eid: 101,
    edepartment: "HR",
    ename: "Alice"
}

let emp1 : employee = {
    eid: 101,
    edepartment: "BA",
    ename: "Bob"
}

console.log(emp.ename, emp.edepartment);
console.log(emp1.ename, emp1.edepartment);

//Eg: 2

interface book {
    title: string;
    readonly author: string;
    display(): void;
}

let mybook: book = {
    title: "TypeScript Basics",
    author: "Jane Doe",
    display()
    {
        console.log(mybook.title,mybook.author);
    }
}

console.log(mybook.title);
console.log(mybook.author);

mybook.title = "Advanced TypeScript";

console.log(mybook.title);
*/

interface Animal{
    name: string;
    sound(): void;
} 

class Dog implements Animal {

    name : string;
    color : string;

    constructor (name:string,color:string){
        this.name = name;
        this.color = color;
    }

    sound(): void {
        console.log("Woof Woof");   
    }
}

let mydog = new Dog("Flora","White");
console.log("Dog Name : " + mydog.name);
console.log("Dog Color : " + mydog.color);

mydog.sound(); 