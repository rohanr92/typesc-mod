let scholarship: string = "TypeScript Full Stack Developer";

scholarship = 'TypeScript Full Stack Developer Program';


console.log(scholarship);


let count: number = 1;



count = 2;


console.log(count);


const isActive: boolean = true;

console.log(isActive);


const greetings: string[] = ["Hello", "Hi", "Hey" ];

greetings.push("Hola");

console.log(greetings);


const scores: number[] = [98, 95, 93];

console.log(scores);


const flags: [string, string, number, boolean] = ['red', 'green', 25, true];


flags[0] = 'blue';


console.log(flags);




const student1 = {
    name: "Alice", 
    age: 23,
    isEnrolled: true,
    course: ["TypeScript", "React", "Node.js", "GraphQL"],
    work: false,
}

const student2 = {
    name: "Alica", 
    age: 24,
    isEnrolled: false,
    course: [],
    work: false,
}


type Student = {
    name: string,
    age: number,
    isEnrolled: boolean,
    course: string[],
    work: boolean,
}


function mainStudent(student: Student): void {
    console.log(student.name);
    console.log(student.age);
    console.log(student.isEnrolled);
    console.log(student.course.join(", "));
    console.log(student.work);
    
}


mainStudent(student1);


let id: null = null;
let data: undefined;

console.log(id, data);
