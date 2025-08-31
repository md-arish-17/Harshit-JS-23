//call method

const user1 = {
    firstName:"muhammad",
    age:19,
    about: function(hobby,favPlayer){
        console.log(this.firstName,this.age,hobby,favPlayer)
    }
}

const user2 = {
    firstName:"arish",
    age:36
}

user1.about()
user1.about.call(user2,"cricket","AB de Villiers")