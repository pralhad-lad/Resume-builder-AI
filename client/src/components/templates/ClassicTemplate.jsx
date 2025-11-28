import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

const ClassicTemplate = ({ data, accentColor }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short"
        });
    };

    return (
        <div className="p-10 text-gray-800 font-sans">
            <header className="border-b pb-4 mb-6">
                <h1 className="text-3xl font-bold" style={{ color: accentColor }}>
                    {data.personal_info.full_name}
                </h1>

                <p className="text-gray-600">{data.personal_info.job_title}</p>

                <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-700">
                    <span className="flex items-center gap-1"><Mail size={14} /> {data.personal_info.email}</span>
                    <span className="flex items-center gap-1"><Phone size={14} /> {data.personal_info.phone}</span>
                    <span className="flex items-center gap-1"><MapPin size={14} /> {data.personal_info.address}</span>
                    {data.personal_info.linkedin && <span className="flex items-center gap-1"><Linkedin size={14} /> {data.personal_info.linkedin}</span>}
                    {data.personal_info.website && <span className="flex items-center gap-1"><Globe size={14} /> {data.personal_info.website}</span>}
                </div>
            </header>

            {/* Summary */}
            {data.summary && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-2" style={{ color: accentColor }}>SUMMARY</h2>
                    <p className="text-gray-700">{data.summary}</p>
                </section>
            )}

            {/* Experience */}
            {data.experience?.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-2" style={{ color: accentColor }}>EXPERIENCE</h2>
                    <ul className="space-y-3">
                        {data.experience.map((exp, index) => (
                            <li key={index}>
                                <p className="font-semibold">{exp.position} — {exp.company}</p>
                                <p className="italic text-sm text-gray-600">
                                    {formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                </p>
                                <p className="text-gray-700">{exp.description}</p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* Education */}
            {data.education?.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-2" style={{ color: accentColor }}>EDUCATION</h2>
                    <ul className="space-y-3">
                        {data.education.map((edu, index) => (
                            <li key={index}>
                                <p className="font-semibold">{edu.degree} — {edu.school}</p>
                                <p className="italic text-sm text-gray-600">
                                    {formatDate(edu.start_date)} - {edu.is_current ? "Present" : formatDate(edu.end_date)}
                                </p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* Skills */}
            {data.skills?.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-2" style={{ color: accentColor }}>SKILLS</h2>
                    <ul className="flex flex-wrap gap-2">
                        {data.skills.map((skill, index) => (
                            <li key={index} className="px-2 py-1 bg-gray-200 rounded text-sm">{skill}</li>
                        ))}
                    </ul>
                </section>
            )}

            {/* Projects */}
            {data.project?.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4" style={{ color: accentColor }}>PROJECTS</h2>

                    <ul className="space-y-4">
                        {data.project.map((proj, index) => (
                            <li key={index} className="border-l-4 pl-4 border-gray-300">
                                <p className="font-bold text-lg">{proj.name}</p>

                                {/* FIXED: SHOW PROJECT TYPE */}
                                {proj.project_type && (
                                    <p className="text-sm font-medium" style={{ color: accentColor }}>
                                        {proj.project_type}
                                    </p>
                                )}

                                <p className="text-gray-700">{proj.description}</p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </div>
    );
};

export default ClassicTemplate;
