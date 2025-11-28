import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

const ModernTemplate = ({ data, accentColor }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
        });
    };

    return (
        <div className="p-10 font-sans bg-white text-gray-900">
            {/* HEADER */}
            <header className="flex items-center justify-between border-b pb-4 mb-6">
                <div>
                    <h1 className="text-4xl font-bold" style={{ color: accentColor }}>
                        {data.personal_info.full_name}
                    </h1>
                    <p className="text-lg text-gray-700">{data.personal_info.job_title}</p>
                </div>
            </header>

            {/* CONTACT */}
            <div className="flex flex-wrap gap-6 text-sm text-gray-700 mb-8">
                <span className="flex items-center gap-1"><Mail size={14} /> {data.personal_info.email}</span>
                <span className="flex items-center gap-1"><Phone size={14} /> {data.personal_info.phone}</span>
                {data.personal_info.address && (
                    <span className="flex items-center gap-1"><MapPin size={14} /> {data.personal_info.address}</span>
                )}
                {data.personal_info.linkedin && (
                    <span className="flex items-center gap-1"><Linkedin size={14} /> {data.personal_info.linkedin}</span>
                )}
                {data.personal_info.website && (
                    <span className="flex items-center gap-1"><Globe size={14} /> {data.personal_info.website}</span>
                )}
            </div>

            {/* SUMMARY */}
            {data.professional_summary && (
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-2" style={{ color: accentColor }}>Professional Summary</h2>
                    <p className="text-gray-800 leading-relaxed">{data.professional_summary}</p>
                </section>
            )}

            {/* EXPERIENCE */}
            {data.experience?.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-3" style={{ color: accentColor }}>Experience</h2>
                    <ul className="space-y-3">
                        {data.experience.map((exp, index) => (
                            <li key={index}>
                                <p className="font-bold text-lg">{exp.position} - {exp.company}</p>
                                <p className="text-sm italic text-gray-600">
                                    {formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                </p>
                                <p className="text-gray-800">{exp.description}</p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* EDUCATION */}
            {data.education?.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-3" style={{ color: accentColor }}>Education</h2>
                    <ul className="space-y-3">
                        {data.education.map((edu, index) => (
                            <li key={index}>
                                <p className="font-bold text-lg">{edu.degree} - {edu.school}</p>
                                <p className="text-sm italic text-gray-600">
                                    {formatDate(edu.start_date)} - {edu.is_current ? "Present" : formatDate(edu.end_date)}
                                </p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* SKILLS */}
            {data.skills?.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-3" style={{ color: accentColor }}>Skills</h2>
                    <ul className="flex flex-wrap gap-2">
                        {data.skills.map((skill, index) => (
                            <li key={index} className="px-3 py-1 bg-gray-200 rounded-md text-sm">{skill}</li>
                        ))}
                    </ul>
                </section>
            )}

            {/* PROJECTS */}
            {data.project?.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-3" style={{ color: accentColor }}>Projects</h2>

                    <ul className="space-y-4">
                        {data.project.map((proj, index) => (
                            <li key={index} className="border-l-4 pl-4 border-gray-300">
                                <p className="text-xl font-bold">{proj.name}</p>

                                {/* FIX: SHOW PROJECT TYPE */}
                                {proj.project_type && (
                                    <p className="text-sm font-semibold mt-1" style={{ color: accentColor }}>
                                        {proj.project_type}
                                    </p>
                                )}

                                {/* DESCRIPTION */}
                                <p className="text-gray-800">{proj.description}</p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </div>
    );
};

export default ModernTemplate;
