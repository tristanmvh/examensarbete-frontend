<!-- A container for the notes -->

<script>
    import Note from "./Note.svelte";
    let request = new Request("/api/notes/find.php");

    const notes = await fetch(request).then((res) => res.json());
</script>

<div class="notes">
    {#each notes as note}
        <Note
            content={note.content}
            created={note.created}
            updated={note.updated}
        />
    {/each}
</div>

<style>
    /* .notes {
        display: grid;
        grid-template-columns: repeat(3, max-content);
        gap: 10px;
        align-items: start;
    } */

    .notes {
        column-gap: 10px;
        max-width: 650px;
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        align-items: start;
    }

    @media only screen and (max-width: 669px) {
        .notes {
            column-count: 1;
            column-gap: 5px;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 40px;
        }
    }
</style>
