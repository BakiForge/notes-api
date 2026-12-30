
const displayUsers = async (req, res) => {
    try {
        const request = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await request.json();
        res.status(200).send(users);
    } catch(error) {
        console.log(error);
    }
}

module.exports = displayUsers;