function Pet(name, type, age) {
    this.name = name;
    this.type = type;
    this.age = age;
    this.id = Symbol();
    this.owner = null;
   
    this.getDescription = function(){
        return this.name + " is a " + this.type + " and is " + this.age +" years old.";
    };
    this.haveBirthday = function() {
        this.age = this.age + 1;
    };
    this.getOwnerName = function() {
        return this.owner?.name ?? "none";
    };
    this.getID = function() { 
        return this.id;
    };
}
    let pet1 = new Pet("Payton", "dog", 10);
    let pet2 = new Pet("Iris", "cat", 3);
    let pet3 = new Pet("Alexander", "cheetah", 12);

    pet1.owner = {
    name: "Ako"
    };
    pet2.owner = {
    name: "Richard"
    };

console.log("Pet 1");
console.log("Name:", pet1.name);
console.log("Type:", pet1.type);
console.log("Age:", pet1.age);
console.log("Owner:", pet1.getOwnerName());
console.log("ID:", pet1.getID()); 
 
console.log("Pet 2");
console.log("Name:", pet2.name);
console.log("Type:", pet2.type);
console.log("Age:", pet2.age);
console.log("Owner:", pet2.getOwnerName());
console.log("ID:", pet2.getID()); 

console.log("Pet 3");
console.log("Name:", pet3.name);
console.log("Type:", pet3.type);
console.log("Age:", pet3.age);
console.log("Owner:", pet3.getOwnerName());
console.log("ID:", pet3.getID()); 
 
pet1.haveBirthday();

console.log("After Birthday");
console.log(pet1.getDescription());

console.log(new Date());


//Reflection

//Question 1: What does this refer to in your constructor and methods?
//"this" refers to the current object that is using the constructor or method.

//Question 2: What does optional chaining do in your code?
//optional chaining checks to see if a property exists before trying to access it.

//Question 3: Why might the Date object be useful in a JS program?
// it's useful because it allows the program to work with the current time and date.

