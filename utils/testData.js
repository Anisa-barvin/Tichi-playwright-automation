module.exports = {

    validUser: {

        email: "barvinanisa@gmail.com",
        password: "Anisa@2005"

    },

    invalidPassword: {

        email: "barvinanisa@gmail.com",
        password: "Wrong@123"

    },

    invalidEmail: {

        email: "abcgmail.com",
        password: "Anisa@2005"

    }

}

module.exports.signup = {
    firstName: "Anisa",
    lastName: "A",
    mobile: "9" + Date.now().toString().slice(-9),

    email: `anisa${Date.now()}@gmail.com`,

    password: "Anisa@2005"
}