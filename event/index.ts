import { serve } from "bun";
import { job } from "./schedule";

serve({
    port: 30000,
    fetch(request) {
        console.log(request.url);
        return new Response("Hello, world!");
    },
})
job();