<!-- A button that logs out the current logged in user -->

<script>
    const handleClick = async () => {
        const request = new Request("/api/auth.php?logout");
        
        await fetch(request).then(res => {
            if(res.ok) {
                //Redirect to login page
                window.location.replace("/#/login");
            }
        });
    }
</script>

<button on:click={handleClick} title="Logga ut">Logga ut</button>