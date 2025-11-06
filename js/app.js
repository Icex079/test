// class Person {
//     #name;
//     #age;

//     constructor(pName, pAge) {
//         this.#name = pName,
//             this.#age = pAge
//     }

//     personal_info() {
//         console.log(`Name is ${this.#name} and age is ${this.#age}`);
//     }

// }

// const bob = new Person("Bob", 25);

// // bob.personal_info();

// // console.log(bob.name)
// // bob.name = "Alice"
// // console.log(bob.name)

// // bob.age = 19
// // console.log(bob.check_age())


// class Employee extends Person {
//     company;
//     salary;
//     constructor(pName, pAge, pCompany, pSalary) {
//         super(pName, pAge)
//         this.company = pCompany
//         this.salary = pSalary
//     }

//     personal_info() {
//         super.personal_info()
//         console.log(`Company is ${this.company} and salary is ${this.salary}`);
//     }
// }

// const worker = new Employee("John", 25, "Google", 5000)
// console.log(worker.personal_info())


class Calculator {
    constructor(pA, pB, pOper) {
        this.a = pA * 1,
            this.b = pB * 1,
            this.oper = pOper
    }

    sum() {
        return this.a + this.b
    }

    minus() {
        return this.a - this.b
    }

    multiply() {
        return this.a * this.b
    }

    divide() {
        return this.a / this.b
    }
    }

    result() {
        switch (this.oper) {
            case "+":
                return this.sum();
            case "-":
                return this.minus();
            case "*":
                return this.multiply();
            case "/":
                if (this.b == 0) {
                    return "Error"
                } else {
                    return this.divide();
                }
            }
        }


let button = document.querySelector("button").addEventListener("click", () => {
    const calc = new Calculator(document.querySelectorAll("input")[0].value, document.querySelectorAll("input")[1].value, document.querySelector("select").value)

    document.querySelector('span').innerHTML = calc.result()
})