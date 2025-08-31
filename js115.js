//bind method
//bind ek function return krega

function about(hobby,favPlayer){
    console.log(this.firstName,this.age,hobby,favPlayer)
}


const user1 = {
    firstName:"muhammad",
    age:19,
}

const user2 = {
    firstName:"arish",
    age:36
}

const myValue = about.bind(user1,"football","None")
myValue()
const myValue2 = about.bind(user2,"cricket","AB de Villiers")
myValue2()