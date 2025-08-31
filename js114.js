//apply method
//call or apply me kuch frk nhi h isme bus array me likh skte h apn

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

about.apply(user1,["football","virat kohli"])
about.apply(user2,["cricket","AB de Villiers"])