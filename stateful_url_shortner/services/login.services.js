const checkAuthToLogIn = new Map();
function setId(uid, user) {
  checkAuthToLogIn.set(uid, user);
  console.log(checkAuthToLogIn);
}
function getId(uid) {
  return checkAuthToLogIn.get(uid);
  console.log("----", checkAuthToLogIn);
}
export { setId, getId };
