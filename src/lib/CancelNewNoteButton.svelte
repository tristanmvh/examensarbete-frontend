<!-- Button that cancels the creation of a note and redirects the user to the homepage -->

<script>
    const handleClick = async () => {
        window.location.replace("/")
    };
</script>

<button on:click="{handleClick}" title="Avbryt">
    Avbryt
</button>