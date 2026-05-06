<!-- A note -->

<script>
    const { content, created, updated } = $props();
</script>

<div class="note">
    <p><span>{created.slice(0, -3)}</span><br />{content}</p>
</div>

<style>
    .note {
        display: inline-block;
        max-width: 200px;
        min-height: 200px;
        border: 1px solid black;
        background-color: rgb(253, 245, 166);
        color: black;
        padding: 5px;
        word-wrap: break-word;
        margin-bottom: 10px;
        border-radius: 5px;
        box-shadow: 10px 5px 5px #eee;
        text-align: left;
        white-space: pre-wrap;
    }

    @media only screen and (max-width: 669px) {
        .note {
            display: block;
            min-width: 100%;
            max-width: 100%;
            box-sizing: border-box;
        }
    }
</style>
