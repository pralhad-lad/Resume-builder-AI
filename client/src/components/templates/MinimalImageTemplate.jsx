import React from "react";

const MinimalImageTemplate = ({ data, accentColor }) => {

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

      <div className="flex gap-6 items-center mb-8">
        {data.personal_info.image && (
          <img
            src={typeof data.personal_info.image === "string" ? data.personal_info.image : URL.createObjectURL(data.personal_info.image)}
            alt="profile"
            className="w-32 h-32 rounded-lg object-cover"
          />
        )}

        <div>
          <h1 className="text-4xl font-bold" style={{ color: accentColor }}>
            {data.personal_info.full_name}
          </h1>
          <p className="text-lg">{data.personal_info.job_title}</p>
        </div>
      </div>

      {/* SUMMARY */}
      {data.professional_summary && (
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-2" style={{ color: accentColor }}>Professional Summary</h2>
          <p>{data.professional_summary}</p>
        </section>
      )}

      {/* EXPERIENCE */}
      {data.experience?.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-2" style={{ color: accentColor }}>Experience</h2>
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

      {/* PROJECTS */}
      {data.project?.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-2" style={{ color: accentColor }}>Projects</h2>

          {data.project.map((proj, index) => (
            <div key={index} className="mb-3">
              <p className="font-bold text-lg">{proj.name}</p>

              {/* FIX ADDED */}
              {proj.project_type && (
                <p className="text-sm font-semibold" style={{ color: accentColor }}>
                  {proj.project_type}
                </p>
              )}

              <p>{proj.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* SKILLS */}
      {data.skills?.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-2" style={{ color: accentColor }}>Skills</h2>
          <ul className="flex flex-wrap gap-2">
            {data.skills.map((skill, index) => (
              <li key={index} className="px-3 py-1 bg-gray-200 rounded-md text-sm">
                {skill}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default MinimalImageTemplate;
