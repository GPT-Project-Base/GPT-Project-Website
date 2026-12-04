/* This is the blog page */
export default function Blog() {

    // TODO: Add sections for each blog post w/ a short title, the description under the title, and a signature of author w/ the date.
    // TODO: Implement keystatic solely for the blog page

    return(
        <div className="bg-[#D4CBB1] min-h-screen">
            <div className="flex flex-col text-center">
                <h1 className="pt-30 text-5xl font-bold text-center text-black">
                    Blog Updates
                </h1>
                <p className="font-medium text-lg pt-10 mx-20 text-center max-w-3xl mx-auto">
                    Read about our latest updates and what we've been working on for the GPT Project. We will be posting updates on progress, features, and comments on the project as it develops.
                </p>
            </div>

            <div>
                <div className="grid grid-rows-3 grid-cols-3 justify-around justify-content pt-20">
                    <div className="bg-[#EFE9D8] border-3 border-[#5C4B34] rounded-lg p-4 ml-15">
                        
                    </div>
                </div>
            </div>
        </div>
    )
}