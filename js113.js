//call method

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

about.call(user1,"football","None")
about.call(user2,"cricket","AB de Villiers")