//call method

const user1 = {
    firstName:"muhammad",
    age:19,
    about: function(){
        console.log(this.firstName,this.age)
    }
}

const user2 = {
    firstName:"arish",
    age:36
}

user1.about()
user1.about.call(user2)  //agr user2 brkct me nhi likhenge to undefined aa jeyga

//call ki madad se agr ek object me function nhi h lekin apn ko dusre me bhi krwana h to apn
//call ka used krke kr skte h