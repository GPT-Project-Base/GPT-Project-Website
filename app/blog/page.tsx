/* This is the blog page */
import { createReader } from "@keystatic/core/reader"
import keystaticConfig from "@/keystatic.config";
import { cacheLife } from "next/cache";
export const instant = false

const reader = createReader(process.cwd(), keystaticConfig);

export default async function Blog() {

    "use cache"
    cacheLife("seconds")

    const blogPosts = await reader.collections.posts.all();
    blogPosts.sort((a, b) => (b.entry.date ?? "").localeCompare(a.entry.date ?? ""));

    return(
        <div className="bg-[#D4CBB1] min-h-screen">
            <div className="flex flex-col text-center sm:p-5">
                <h1 className="pt-30 text-5xl font-medium text-center text-black">
                    Blog Updates
                </h1>
                <p className="font-medium text-lg pt-10 text-center max-w-3xl mx-auto sm:px-5">
                    Read about our latest updates and what we've been working on for the GPT Project. We will be posting updates on progress, features, and comments on the project as it develops.
                </p>

            <div>
                {blogPosts.length === 0 && (
                    <p className="text-center font-sm text-3xl pt-30">No blog posts available at the moment.</p>
                )}
            </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 flex flex-col gap-4 pt-20">
                    {blogPosts.map(({ slug, entry }) => (
                        <div key={slug} className="bg-[#EFE9D8] border-3 border-[#5C4B34] rounded-lg p-4 items-center mx-10">
                            <h2 className="text-2xl font-bold">{entry.title}</h2>
                            <p className="text-lg my-2">{entry.text}</p>
                            <p className="text-sm text-[#5C4B34]">By {entry.author} on {entry.date}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}