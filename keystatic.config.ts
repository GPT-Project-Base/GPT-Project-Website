import { config, fields, collection } from "@keystatic/core";

export default config({
    storage: {
        kind: "local",
    },

    collections: {
        posts: collection({
            label: "Blog Posts",
            slugField: "title",
            path: "content/blog-posts/*",
            schema: {
                // Title, author, date, and the update text for the blog card
                title: fields.slug({ name: { label: "Title"}}),
                author : fields.text({ label: "Author"}),
                date: fields.date({ label: "Date", defaultValue: { kind: "today" }}),
                text: fields.text({ label: "Updates on the project" }),
            },
        }),
    },
});