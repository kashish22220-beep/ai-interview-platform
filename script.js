const fullname = document.getElementById('fullname');
const email = document.getElementById('email');
const repeat_pass = document.getElementById('pass1');
const pass = document.getElementById('pass');
const form = document.getElementById('form');
const error_message = document.getElementById('error-message');


form.addEventListener("submit", async (e) => {

    e.preventDefault();

    let errors = [];


    // =========================
    // SIGNUP OR LOGIN VALIDATION
    // =========================

    if (fullname) {

        // SIGNUP PAGE
        errors = getsignupFormError(
            fullname.value,
            email.value,
            pass.value,
            repeat_pass.value
        );

    } else {

        // LOGIN PAGE
        errors = getloginFormError(
            email.value,
            pass.value
        );
    }


    // =========================
    // SHOW VALIDATION ERRORS
    // =========================

    if (errors.length > 0) {

        error_message.innerText = errors.join(". ");
        return;
    }


    // =========================
    // SIGNUP API
    // =========================

    if (fullname) {

        const user = {
            name: fullname.value,
            email: email.value,
            password: pass.value
        };


        try {

            const response = await fetch(
                "http://localhost:8080/api/users/signup",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(user)
                }
            );


            if (response.ok) {

                alert("Registration Successful!");

                window.location.href = "login.html";

            } else {

                const message = await response.text();

                alert(message);
            }


        } catch (error) {

            console.error(error);

            alert("Server Error");
        }
    }


    // =========================
    // LOGIN API
    // =========================

    else {

        const loginUser = {

            email: email.value,

            password: pass.value
        };


        try {

            const response = await fetch(
                "http://localhost:8080/api/users/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(loginUser)
                }
            );


            // =========================
            // LOGIN SUCCESS
            // =========================

            if (response.ok) {

                const user = await response.json();


                // Save logged-in user
                localStorage.setItem(
                    "user",
                    JSON.stringify(user)
                );


                // Open Dashboard
                window.location.href = "dashboard.html";

            }


            // =========================
            // LOGIN FAILED
            // =========================

            else {

                const message = await response.text();

                alert(message);
            }


        } catch (error) {

            console.error(error);

            alert("Server Error");
        }
    }

});


// ==================================================
// SIGNUP VALIDATION
// ==================================================

function getsignupFormError(
    fullname,
    email,
    pass,
    repeat_pass
) {

    let errors = [];


    if (fullname === '' || fullname == null) {

        errors.push('Name is required!');
    }


    if (email === '' || email == null) {

        errors.push('Email is required!');
    }


    if (pass === '' || pass == null) {

        errors.push('Password is required!');

    }

    else if (
        pass.length < 8 ||
        !/[A-Z]/.test(pass) ||
        !/[a-z]/.test(pass) ||
        !/\d/.test(pass) ||
        !/[!@#$%^&*]/.test(pass)
    ) {

        errors.push(
            "Password must be atleast 8 characters and contain atleast 1 uppercase, 1 lowercase, 1 number, 1 special character"
        );
    }


    if (repeat_pass === '' || repeat_pass == null) {

        errors.push(
            'Confirm Password is required!'
        );
    }


    if (pass !== repeat_pass) {

        errors.push(
            'Password and confirm password do not match!'
        );
    }


    return errors;
}


// ==================================================
// LOGIN VALIDATION
// ==================================================

function getloginFormError(email, pass) {

    let errors = [];


    if (pass === '' || pass == null) {

        errors.push(
            'Password is required!'
        );

    }

    else if (
        pass.length < 8 ||
        !/[A-Z]/.test(pass) ||
        !/[a-z]/.test(pass) ||
        !/\d/.test(pass) ||
        !/[!@#$%^&*]/.test(pass)
    ) {

        errors.push(
            "Password must be atleast 8 characters and contain atleast 1 uppercase, 1 lowercase, 1 number, 1 special character"
        );
    }


    if (email === '' || email == null) {

        errors.push(
            'Email is required!'
        );
    }


    return errors;
}


// ==================================================
// REMOVE ERROR STYLE WHEN USER TYPES
// ==================================================

const allInputs = [
    fullname,
    email,
    pass,
    repeat_pass
].filter(input => input != null);


allInputs.forEach(input => {

    input.addEventListener('input', () => {

        if (
            input.parentElement.classList.contains('incorrect')
        ) {

            input.parentElement.classList.remove(
                'incorrect'
            );
        }

    });

});
