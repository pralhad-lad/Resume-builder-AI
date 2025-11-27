import { response } from "express";
import Resume from "../models/Resume.js";
import ai from "../configs/ai.js";

// controller for enhancing a resumes professional sumary
// POST: /api/ai/enhance-pro-sum
export const enhanceProfessionalSummary = async (req, res) => {
    try {
        const { userContent } = req.body;

        if (!userContent) {
            return res.status(400).json({ message: 'Missing required fields' })
        }

        // ⭐ CHANGE 1: replaced ai.chat.completions.create() with ai.responses.create()
        const response = await ai.responses.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                { role: "system", content: "You are an expert in resume writing, Your task is to enhance the professional summary of a resume, The summary should be 1-2 sentenses also highlighting key skills, experience, and career objectives. Make it compelling and ATS-friendly. and only return text no options or anything else." },
                {
                    role: "user",
                    content: userContent,
                },
            ],
        })

        // ⭐ CHANGE 2: replaced response.choices[0].message.content with response.output_text
        const enhanceContent = response.output_text;
        return res.status(200).json({ enhanceContent })
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}


// controller for enhancing a resumes job description
// POST: /api/ai/enhance-job-desc
export const enhanceJobDescription = async (req, res) => {
    try {
        const { userContent } = req.body;

        if (!userContent) {
            return res.status(400).json({ message: 'Missing required fields' })
        }

        // ⭐ CHANGE 3: replaced ai.chat.completions.create() with ai.responses.create()
        const response = await ai.responses.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                {
                    role: "system",
                    content: "You are an expert in resume writing. Your task is to enhance the job description of a resume, The job description should be only in 1-2 sentence also highlighting key responsibilities and achivements. Use actions verbs and quantifiable result where possible. Make it ATS-friendly. and only return text no options or anything else."
                },
                {
                    role: "user",
                    content: userContent,
                },
            ],
        })

        // ⭐ CHANGE 4
        const enhanceContent = response.output_text;
        return res.status(200).json({ enhanceContent })
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}


// controller for extracting + uploading a resume
// POST: /api/ai/upload-resume
export const uploadResume = async (req, res) => {
    try {

        const { resumeText, title } = req.body;
        const userId = req.userId;

        if (!resumeText) {
            return res.status(400).json({ message: 'Missing required fields' })
        }

        const systemPrompt = "Yor are an expert AI Agent to extract data from resume."

        const userPrompt = `extract data from this resume: ${resumeText}
        
        Provide data in the following JSON format with no additional text before after:
        
        {
            professional_summary: { type:String, default: ''},
            skills: [{ type:String}],
            personal_info: {
                image: { type:String, default: ''},
                full_name: { type:String, default: ''},
                profesion: { type:String, default: ''},
                email: { type:String, default: ''},
                phone: { type:String, default: ''},
                location: { type:String, default: ''},
                linkedin: { type:String, default: ''},
                website: { type:String, default: ''},
        },
            experience: [
        {
                 company: { type: String},
                 position: { type: String},
                 start_date: { type: String},
                 end_date: { type: String},
                 description: { type: String},
                 is_current: { type: String},
        }
    ],
            projects: [
        {
                name: { type: String},
                type: { type: String},
                description: { type: String},
        }
    ],
            education: [
        {
                institution: { type: String},
                degree: { type: String},
                field: { type: String},
                graduation_date: { type: String},
                gpa: { type: String},
        }
        }
        `;

        // ⭐ CHANGE 5: replaced ai.chat.completions.create() with ai.responses.create()
        // ⭐ CHANGE 6: removed response_format because unsupported for Gemini
        const response = await ai.responses.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                {
                    role: "system",
                    content: systemPrompt
                },
                {
                    role: "user",
                    content: userPrompt,
                },
            ],
        })

        // ⭐ CHANGE 7: replaced response.choices[0].message.content with response.output_text
        const extractedData = response.output_text;

        const parsedData = JSON.parse(extractedData)
        const newResume = await Resume.create({ userId, title, ...parsedData })

        res.json({ resumeId: newResume._id })
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}
