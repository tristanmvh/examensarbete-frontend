<!-- Button that changes the user's location to /new -->

<script>
    const handleClick = async () => {
        window.location.replace("#/new")
    };
</script>

<button on:click="{handleClick}" title="Ny anteckning">
    Ny Anteckning
</button>