function loginuser(username ,callback) {
    setTimeout(() => {
        console.log("User Logged in");
        callback({userId: 1, username:username});
    } ,1000 );
}
function getUserProfile(userId, callback) {
 setTimeout(() => {
    console.log("User profile fetched");
    callback({userId:userId, name: "Shahid Ali", age:25});
 }, 1000);
}
function getUserOrders(userId, callback) {
    setTimeout(() => {
        console.log("User orders fetched");
        callback(["Order 1", "Order 2","Order 3"]);
    }, 1000);
}
loginuser("Shahid", (user) => {
    console.log("Logged in user data:", user);

    getUserProfile(user.userId, (profile) =>{
        console.log("Use profile data:", profile);
        getUserOrders(user.userId, (orders) =>{
            console.log("User orders data:", orders);
        });
    });
});