const apiData = {
  user: {
    social: {
      twitter: {
        username: "opi_dev"
      }
    }
  }
};


function getTwitterUsername(User_Data) {
   const data = User_Data?.user?.social?.twitter?.username;
   if(typeof data !== "string") return "Not available"
   if(data.trim().length === 0) return "Not available"
   return data
}

// console.log(getTwitterUsername(apiData))// "opi_dev"


// console.log(getTwitterUsername({})) // "Not available"
console.log(getTwitterUsername({ user: { social: {} } })) // "Not available"
// getTwitterUsername({ user: { social: { twitter: { username: "" } } } }) // "Not available"
// getTwitterUsername({ user: { social: { twitter: { username: "   " } } } }) // "Not available"
// getTwitterUsername({ user: { social: { twitter: { username: 123 } } } }) // "Not available"
