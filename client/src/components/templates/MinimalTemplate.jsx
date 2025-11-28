import React from "react";

const MinimalTemplate = ({ data, accentColor }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <div className="p-10 font-sans bg-white text-gray-900 leading-relaxed">

      {/* HEADER */}
      <div className="text-center mb-6">
        <h1 className="text-4xl font-bold" style={{ color: accentColor }}>
          {data.personal_info.full_name}
        </h1>
        <p className="text-lg text-gray-700">{data.personal_info.job_title}</p>
      </div>

      {/* CONTACT */}
      <div className="text-center text-sm text-gray-600 space-x-4 mb-8">
        <span>{data.personal_info.email}</span>
        <span>|</span>
        <span>{data.personal_info.phone}</span>
        {data.personal_info.address && (
          <>
            <span>|</span>
            <span>{data.personal_info.address}</span>
          </>
        )}
      </div>

      {/* SUMMARY */}
      {data.professional_summary && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2" style={{ color: accentColor }}>
            Professional Summary
          </h2>
          <p>{data.professional_summary}</p>
        </section>
      )}

      {/* EXPERIENCE */}
      {data.experience?.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2" style={{ color: accentColor }}>Experience</h2>
          <ul className="space-y-2">
            {data.experience.map((exp, index) => (
              <li key={index}>
                <p className="font-bold">
                  {exp.position} - {exp.company}
                </p>
                <p className="text-sm text-gray-600">
                  {formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}
                </p>
                <p>{exp.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* EDUCATION */}
      {data.education?.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2" style={{ color: accentColor }}>Education</h2>
          <ul className="space-y-2">
            {data.education.map((edu, index) => (
              <li key={index}>
                <p className="font-bold">
                  {edu.degree} - {edu.school}
                </p>
                <p className="text-sm text-gray-600">
                  {formatDate(edu.start_date)} - {edu.is_current ? "Present" : formatDate(edu.end_date)}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* SKILLS */}
      {data.skills?.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2" style={{ color: accentColor }}>Skills</h2>
          <ul className="flex flex-wrap gap-2">
            {data.skills.map((skill, index) => (
              <li key={index} className="px-3 py-1 bg-gray-200 rounded-md text-sm">
                {skill}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* PROJECTS */}
      {data.project?.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2" style={{ color: accentColor }}>Projects</h2>
          <ul className="space-y-3">

            {data.project.map((proj, index) => (
              <li key={index}>
                <p className="font-bold text-lg">{proj.name}</p>

                {/* FIX ADDED */}
                {proj.project_type && (
                  <p className="text-sm font-semibold" style={{ color: accentColor }}>
                    {proj.project_type}
                  </p>
                )}

                <p>{proj.description}</p>
              </li>
            ))}

          </ul>
        </section>
      )}
    </div>
  );
};

export default MinimalTemplate;
