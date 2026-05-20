import frameworkData from "./framework.json";
import { useState } from "react"; /* <ini tambahan/> */

export default function FrameworkListSearchFilter() {
    /* <ini tambahan/> */
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedTag, setSelectedTag] = useState("");

    /* <ini tambahan/> */
    const _searchTerm = searchTerm.toLowerCase();
    const filteredFrameworks = frameworkData.filter((framework) => {
        const matchesSearch =
            framework.name
                .toLowerCase()
                .includes(_searchTerm) ||
            framework.description
                .toLowerCase()
                .includes(_searchTerm);

        const matchesTag = selectedTag ? framework.tags.includes(selectedTag) : true;

        return matchesSearch && matchesTag;
    });

    /* <ini tambahan/> */
    const allTags = [
        ...new Set(frameworkData.flatMap((framework) => framework.tags)),
    ];

    return (
        <div className="p-8">
            <input
                type="text"
                name="searchTerm"
                placeholder="Search framework..."
                className="w-full p-2 border border-gray-300 rounded mb-4"
                onChange={(e) => setSearchTerm(e.target.value)}/* <ini tambahan/> */
            />

            <select
                name="selectedTag"
                className="w-full p-2 border border-gray-300 rounded mb-4"
                onChange={(e) => setSearchTerm(e.target.value)}/* <ini tambahan/> */
            >
                <option value="">All Tags</option>
                {allTags.map((tag, index) => (
                    <option key={index} value={tag}>
                        {tag}
                    </option>
                ))}
            </select>

            {filteredFrameworks.map((item) => (
                <div key={item.id} className="border p-4 mb-4 rounded-lg shadow-md bg-white">
                    <h2 className="text-lg font-bold text-gray-800">{item.name}</h2>
                    <p className="text-gray-600">{item.description}</p>
                    <p>Developed By : <a className="font-bold">{item.details.developer}</a>({item.details.releaseYear})</p>
                    <a className="text-blue-500 underline" href={item.details.officialWebsite}>Visit Website</a>
                    <br />
                    <span>{item.tags.map((tag, index) => (<span key={index} className="bg-gray-200 text-gray-700 px-2 py-1 text-xs rounded-full mr-2">{tag}</span>))}
                    </span>
                </div>
            ))}
        </div>
    )
}