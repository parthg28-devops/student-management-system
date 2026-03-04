function login(user) {
if (user.role === "student") {
return "Welcome Student";
}
if (user.role === "admin") {
return "Welcome admin";
}
return "Access Denied";
}
module.exports = login;
