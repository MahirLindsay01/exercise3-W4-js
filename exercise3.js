// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
    let localCount = 0;
    console.log("Local count:", localCount);
}

// TODO: Create a function that tries to modify both variables
function modifyVariables() {
    globalCount++;
    // localCount++; // This would cause an error as localCount is not defined in this scope
}
console.log("Global count before modification:", globalCount);
modifyVariables();
console.log("Global count after modification:", globalCount);


// TODO: Create a Student constructor function
function Student(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
}


// TODO: Create several student instances
const student1 = new Student("John", "Doe", 20);
const student2 = new Student("Jane", "Smith", 22);
const student3 = new Student("Bob", "Johnson", 21);

// TODO: Create an object literal with nested properties
const school = {
    name: "Greenwood High",
    location: "New York",
    students: [student1, student2, student3],
    principal: {
        firstName: "Alice",
        lastName: "Brown"
    }
};
console.log(school);
