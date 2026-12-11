import Image from "next/image";

/* This is the about us page */
export default function AboutUs() {

    return(
        <div className="min-h-screen bg-[#D4CBB1]">
            <div className="flex flex-col text-center sm:px-5">
                <h1 className="pt-30 text-5xl font-medium text-center text-black">
                    About Team GPT
                </h1>
                <p className="font-medium text-lg pt-10 text-center max-w-3xl mx-auto sm:px-5">
                    Learn more about the team behind this project and what our strengths are.
                </p>
                <p className="font-medium text-lg pt-10 text-center max-w-3xl mx-auto sm:px-5">
                    We are a group of Computer Science students at the California State University of Northridge, 
                    each with a diverse set of skills and experiences that we all bring to the table.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 sm:px-5 sm:pb-10 lg:grid-cols-5 gap-4 pt-20">
                    <div className="bg-[#EFE9D8] border-3 border-[#5C4B34] rounded-lg p-4 items-center mx-10 shadow-md">
                        {/* <Image src="" alt="Christian Figeroa" width={200} height={200} className="rounded-full mx-auto"/> */}
                        <h2 className="text-2xl font-bold pt-4">Christian Figeroa</h2>
                        <p className="text-lg my-2">Backend Developer</p>
                    </div>
                    <div className="bg-[#EFE9D8] border-3 border-[#5C4B34] rounded-lg p-4 items-center mx-10 shadow-md">
                        {/* <Image src="" alt="Isamar Martinez" width={200} height={200} className="rounded-full mx-auto"/> */}
                        <h2 className="text-2xl font-bold pt-4">Isamar Martinez</h2>
                        <p className="text-lg my-2">Frontend Developer</p>
                    </div>
                    <div className="bg-[#EFE9D8] border-3 border-[#5C4B34] rounded-lg p-4 items-center mx-10 shadow-md">
                        {/* <Image src="" alt="Rafael Apostol" width={200} height={200} className="rounded-full mx-auto"/> */}
                        <h2 className="text-2xl font-bold pt-4">Rafael Apostol</h2>
                        <p className="text-lg my-2">Visualizer Developer</p>
                    </div>
                    <div className="bg-[#EFE9D8] border-3 border-[#5C4B34] rounded-lg p-4 items-center mx-10 shadow-md">
                        {/* <Image src="" alt="Diego Martinez" width={200} height={200} className="rounded-full mx-auto"/> */}
                        <h2 className="text-2xl font-bold pt-4">Diego Martinez</h2>
                        <p className="text-lg my-2">ML Engineer</p>
                    </div>
                    <div className="bg-[#EFE9D8] border-3 border-[#5C4B34] rounded-lg p-4 items-center mx-10 shadow-md">
                        {/* <Image src="" alt="Chutiwat Nontavarnit" width={200} height={200} className="rounded-full mx-auto"/> */}
                        <h2 className="text-2xl font-bold pt-4">Chutiwat Nontavarnit</h2>
                        <p className="text-lg my-2">Researcher</p>
                    </div>
                </div>
            </div>
        </div>
    )
}