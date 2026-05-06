<!-- Login page-->

<script>
    import getUser from "../lib/js/getUser";

    let errorMessage = $state("");

    const user = await getUser();

    //redirect the user to the homepage if they are already logged in
    if (user) {
        window.location.replace("/");
    }

    //Handle the user login request
    async function loginHandler(event) {
        event.preventDefault(); //Prevent reload

        const username = document.getElementById("input-username").value;
        const password = document.getElementById("input-password").value;

        const response = await fetch("/api/auth.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
                username: username,
                password: password,
            }),
        })
            .then((res) => {
                //Response handling
                if (res.ok) {
                    window.location.replace("/");
                } else if (res.status == 401) {
                    errorMessage = "Fel användarnamn eller lösenord.";
                } else if (res.status == 408) {
                    errorMessage =
                        "Det gick inte att ansluta till servern. Kontrollera din internuppkloppling.";
                } else if (res.status >= 500 && res.status <= 599) {
                    errorMessage =
                        "Ett internt serverfel har uppstått. Vänligen försök igen senare.";
                }
            })
            .catch((error) => {
                console.error(error);
            });
    }
</script>

<main>
    <div class="login-container">
        <img src="postit.png" id="logo" alt="logotype   " />
        <form on:submit={loginHandler} method="POST">
            <input
                type="text"
                id="input-username"
                placeholder="Username"
                required
            />
            <input
                type="password"
                id="input-password"
                placeholder="Password"
                required
            />
            <input
                type="submit"
                id="input-login-button"
                value="Logga in"
                required
            />
            <span>{errorMessage}</span>
        </form>
    </div>
</main>

<style>
    .login-container {
        display: block;
        max-width: 350px;
    }

    #logo {
        width: 100%;
    }

    main {
        display: flex;
        flex-direction: column;
        align-items: center;
        height: 100%;
    }

    input {
        display: block;
        margin: 3px 0px;
    }

    form {
        width: 100%;
        display: flex;
        flex-direction: column;
    }
</style>
