class User {

    firstName;
    lastName;
    notes;

    constructor(firstName, lastName, notes) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.notes = notes;
    }
}

let mari = new User('Mari', 'Doucet', [13, 12, 15]);
let hugues = new User('Hugues', 'Froger', [14, 11, 17, 13]);

console.log(mari);
console.log(hugues);

console.log(mari.notes.length);
console.log(hugues.notes.length);
