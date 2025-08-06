//function
function funcA(){
    console.log('Hello....');
    console.log('Hi....');
}


function funcB(param1: number, param2 : string){
    console.log(param1)
    console.log(param2)
}

funcA()
funcA()
funcB(100, 'wow wow wow')
funcA()
// funcB(100, 200) error