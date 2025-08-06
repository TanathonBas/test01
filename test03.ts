//data type ฃนิดข้อมมูล 
let data1 : number
data1 = 20
let data2 : string
data2 = 'aaa'  
data2 = "bbb"
data2 = 'ccc'

console.log(data2);

let data3 : boolean
data3 = true
data3 = false

let data4 : string[] = []
data4[0] = 'xxx'
data4[1] = 'yyy'
data4[2] = 'zzz'
// error data4[3] = 555 ไม่ใช่ string

let data5 : (string | number | boolean)[] = []
data5[0] = `Hello....`
data5[1] = 111
data5[2] = 222
data5[3] = 333
data5[4] = `Hi....`
data5[5] = true

let data6 : number [] = [10,20,30,40,50]

let data7 : object = {
    name : 'sombat',
    age : 20,
    salary : 15000.0
}

console.log(data7);