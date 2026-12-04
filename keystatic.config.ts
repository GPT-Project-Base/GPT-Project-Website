import { config, fields, collection } from "@keystatic/core";

export default config({
    storage: {
        kind: "local",
    },

    collections: {
        posts: collection({
            label: "Blog Posts",
            slugField: "title",
            path: "content/posts/*",
            format: { contentField: "content" },
            schema: {
                // Title, author, date, and the update text for the blog card
                title: fields.slug({ name: { label: "Title"}}),
                author : fields.text({ label: "Author"}),
                date: fields.date({ label: "Date", defaultValue: { kind: "today" }}),
                update: fields.text({ label: "Update", }),
            },
        }),
    },
});