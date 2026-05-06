<!-- The homepage -->

<script>
    import getUser from "../lib/js/getUser";

    import NewNoteButton from "../lib/NewNoteButton.svelte";
    import LogoutButton from "../lib/LogoutButton.svelte";
    import Notes from "../lib/Notes.svelte";

    const user = await getUser();

    //redirect the user to the login if they aren't logged in
    if (!user) {
        window.location.replace("#/login");
        window.location.reload();
    }
</script>

<nav>
    <p>Hej, {user.username}</p>
    <div class="buttons">
        <NewNoteButton />
        <LogoutButton />
    </div>
</nav>

<main>
    <Notes />
</main>

<style>
    nav {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        padding: 20px;
    }

    @media only screen and (min-width: 670px) {
        main {
            display: flex;
            flex-direction: row;
            justify-content: center;
        }
    }
</style>
