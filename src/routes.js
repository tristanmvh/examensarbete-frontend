import NotFound from "./routes/NotFound.svelte";
import Home from "./routes/Home.svelte";
import New from "./routes/New.svelte";
import Login from "./routes/Login.svelte";

export default {
    "/": Home,

    "/new": New,

    "/login": Login,

    "*": NotFound,
};