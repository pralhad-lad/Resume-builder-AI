import { Loader2, Sparkles } from 'lucide-react'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import api from '../configs/api'
import toast from 'react-hot-toast'

const ProfessionalSummaryForm = ({ data, onChange, setResumeData }) => {

    const { token } = useSelector(state => state.auth)
    const [isGenerating, setIsGenerating] = useState(false)

    const generateSummary = async () => {
        try {
            setIsGenerating(true)
            const prompt = `enhance my professional summary "${data}"`;
            // ⭐ CHANGE: send Bearer token so backend auth middleware accepts it
            const response = await api.post('/api/ai/enhance-pro-sum',
                { userContent: prompt },
                { headers: { Authorization: 'Bearer ' + token } } // ⭐ CHANGE
            )

            // ⭐ CHANGE: backend returns { enhanceContent } — use that
            setResumeData(prev => ({ ...prev, professional_summary: response.data.enhanceContent })) // ⭐ CHANGE
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message)
        }
        finally {
            setIsGenerating(false)
        }
    }

  return (
    <div className='space-y-4'>
        <div className='flex items-center justify-between'>
            <div>
                <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Professional Summary</h3>
                <p className='text-sm text-gray-500'>Add summary for your resume here</p>
            </div>

            <button disabled={isGenerating} onClick={generateSummary} className='flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors disabled:opacity-50'>
                {isGenerating ? (<Loader2 className='size-4 animate-spin'/>) : (<Sparkles className='size-4'/>)}
                {isGenerating ? 'Enhancing...' : 'AI Enhance'} {/* ⭐ CHANGE: removed duplicate trailing 'AI Enhance' */}
            </button>
        </div>

        <div className='mt-6'>
            <textarea rows={7} value={data || ""} onChange={(e)=>onChange(e.target.value)} className='w-full p-3 px-4 mt-2 border text-sm border-gray-400 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none' placeholder='Write a compilling professional sumary that highlights your key strength and career objectives...'/>

                <p className='text-xs text-gray-500 ma-w-4/5 mx-auto text-center'>Tip: Keep it concies (3-4 sentenses) and focus on your most relevant achivements and skills</p>
        </div>
    </div>
  )
}

export default ProfessionalSummaryForm
