class student{
    fname: string = ''
    age: number = 0

    showInfo (){
        console.log(`Hi...${this.fname}`)
        console.log(`Your age...${this.age}`)
    }
}

let obj1 = new student()
let obj2 = new student()

obj1.fname = 'sombat'
obj1.age = 20
obj1.showInfo()