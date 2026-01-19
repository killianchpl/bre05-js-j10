class Cat {

    firstName;
    lastName;
    color;

    constructor(firstName, lastName, grades) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.grades = grades;
    }
}


let Garfield = new Cat('Garfield', 10, 'orange');
let Felix = new Cat('Felix', 5, 'noir et blanc');

console.log(Garfield);
console.log(Felix);
