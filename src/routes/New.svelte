<script>
    import "../assets/user-input.css";

    import getUser from "../lib/js/getUser";
    import CancelNewNoteButton from "../lib/CancelNewNoteButton.svelte";

    const user = await getUser();

    //redirect the user to the login if they aren't logged in
    if (!user) {
        window.location.replace("#/login");
        window.location.reload();
    }

    async function newNoteHandler(event) {
        const content = document.getElementById("content").value;

        event.preventDefault();

        if (event.submitter.name === "submit") {
            const response = await fetch("/api/notes/new.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: new URLSearchParams({
                    content: content,
                    userId: user.userId,
                }),
            })
                .then((res) => {
                    if (res.ok) {
                        window.location.replace("/");
                    }
                })
                .catch((error) => {
                    console.log("No connection to server");
                });
        }
    }
</script>

<main>
    <form on:submit={newNoteHandler}>
        <textarea
            id="content"
            rows="5"
            cols="33"
            minlength="1"
            maxlength="256"
            required
            placeholder="Skriv här..."
        ></textarea>
        <div class="buttons">
            <CancelNewNoteButton />
            <input type="submit" name="submit" />
        </div>
    </form>
</main>

<style>
    main {
        padding: 20px;
        flex-direction: row;
        display: flex;
        justify-content: center;
    }

    textarea {
        font-size: 0.8rem;
        letter-spacing: 1px;
        padding: 10px;
        max-width: 100%;
        line-height: 1.5;
        border-radius: 5px;
        border: 1px solid #cccccc;
        box-shadow: 1px 1px 1px #999999;
    }

    form {
        display: flex;
        flex-direction: column;
        max-width: 500px;
    }

    .buttons {
        padding-top: 10px;
        display: flex;
        flex-direction: column;
        gap: 5px;
    }
</style>
