'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Copy, Download, Save, Sparkles, FileText, CheckCircle, Briefcase, Wand2 } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useToast } from '@/components/ui/use-toast'

// Typing animation hook
function useTypingEffect(text: string, speed: number = 10, enabled: boolean = true) {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (!enabled || !text) {
      setDisplayedText(text)
      setIsComplete(true)
      return
    }

    setDisplayedText('')
    setIsComplete(false)
    let index = 0

    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1))
        index++
      } else {
        setIsComplete(true)
        clearInterval(interval)
      }
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed, enabled])

  return { displayedText, isComplete }
}

export default function ProposalsPage() {
  const [jobTitle, setJobTitle] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [requirements, setRequirements] = useState('')
  const [tone, setTone] = useState('professional')
  const [experienceLevel, setExperienceLevel] = useState('mid')
  const [generatedProposal, setGeneratedProposal] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [templateName, setTemplateName] = useState('')
  const [showTyping, setShowTyping] = useState(false)
  const [savedToast, setSavedToast] = useState(false)
  const { toast } = useToast()

  const { displayedText, isComplete } = useTypingEffect(generatedProposal, 5, showTyping)

  const getToneText = (selectedTone: string) => {
    const tones: Record<string, string> = {
      professional: 'I am writing to express my strong interest',
      friendly: 'I was thrilled to come across',
      formal: 'I respectfully submit my application',
      expert: 'As a seasoned professional, I am confident',
      concise: 'I am the right fit'
    }
    return tones[selectedTone] || tones.professional
  }

  const handleGenerate = useCallback(async () => {
    setIsGenerating(true)
    setGeneratedProposal('')
    setShowTyping(true)
    
    // Simulate AI generation with delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const proposal = `Dear Hiring Manager,

${getToneText(tone)} in the ${jobTitle} position. With ${experienceLevel === 'senior' ? 'over 8 years' : experienceLevel === 'mid' ? '5+ years' : '2+ years'} of experience in the field and a proven track record of delivering exceptional results, I am confident in my ability to exceed your expectations.

📋 Project Understanding:
${jobDescription}

🎯 My Approach:
Based on the requirements you've outlined, I propose a comprehensive solution that addresses each key point:

${requirements.split('\n').filter(r => r.trim()).map((req, i) => `${i + 1}. ${req.trim()}`).join('\n')}

✨ Why Choose Me:
• Proven expertise with similar projects
• Clear communication throughout the project lifecycle
• Commitment to quality and timely delivery
• Flexible and collaborative approach
• ${experienceLevel === 'senior' ? 'Leadership experience and mentoring capabilities' : 'Eager to learn and adapt quickly'}

📅 Timeline & Deliverables:
I can begin immediately and deliver the project within the agreed timeframe, with regular updates and milestones to ensure we stay on track.

💼 Next Steps:
I look forward to the opportunity to work with you on this exciting project. Please feel free to reach out if you have any questions or would like to discuss the proposal further.

Best regards,
[Your Name]

---
// Connect to Supabase: saveProposal({ title: "${jobTitle}", content: proposal, tone: "${tone}" })`

    setGeneratedProposal(proposal)
    setIsGenerating(false)
  }, [jobTitle, jobDescription, requirements, tone, experienceLevel])

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(generatedProposal)
    toast({
      title: "Copied to clipboard",
      description: "Your proposal has been copied successfully.",
    })
  }, [generatedProposal, toast])

  const handleSave = useCallback(() => {
    // Connect to Supabase: saveProposal()
    setSavedToast(true)
    toast({
      title: "Proposal saved",
      description: "Your proposal has been saved to the cloud.",
    })
    setTimeout(() => setSavedToast(false), 2000)
  }, [toast])

  const handleExportPDF = useCallback(() => {
    // PDF export logic - Connect to Supabase Storage
    toast({
      title: "Exporting PDF",
      description: "Your proposal is being exported...",
    })
  }, [toast])

  const handleSaveTemplate = useCallback(() => {
    // Connect to Supabase: saveTemplate()
    toast({
      title: "Template saved",
      description: `Template "${templateName}" has been saved.`,
    })
    setTemplateName('')
  }, [templateName, toast])

  return (
    <div className="container mx-auto p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-primary to-purple-600 flex items-center justify-center">
            <Wand2 className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Proposal Generator</h1>
            <p className="text-muted-foreground">Create compelling proposals powered by AI</p>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="border-border h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Job Details
              </CardTitle>
              <CardDescription>Enter the job information to generate a tailored proposal</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-2"
              >
                <Label htmlFor="jobTitle">Job Title</Label>
                <Input
                  id="jobTitle"
                  placeholder="e.g., Full Stack Developer"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="transition-all focus:ring-2 focus:ring-primary/20"
                />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-2"
              >
                <Label htmlFor="jobDescription">Job Description</Label>
                <Textarea
                  id="jobDescription"
                  placeholder="Paste the job description here..."
                  rows={5}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="transition-all focus:ring-2 focus:ring-primary/20"
                />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="space-y-2"
              >
                <Label htmlFor="requirements">Key Requirements</Label>
                <Textarea
                  id="requirements"
                  placeholder="List the key requirements (one per line)..."
                  rows={4}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  className="transition-all focus:ring-2 focus:ring-primary/20"
                />
              </motion.div>

              <div className="grid grid-cols-2 gap-4">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="space-y-2"
                >
                  <Label htmlFor="tone">Tone</Label>
                  <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger id="tone">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="friendly">Friendly</SelectItem>
                      <SelectItem value="formal">Formal</SelectItem>
                      <SelectItem value="expert">Expert</SelectItem>
                      <SelectItem value="concise">Concise</SelectItem>
                    </SelectContent>
                  </Select>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 }}
                  className="space-y-2"
                >
                  <Label htmlFor="experience">Experience Level</Label>
                  <Select value={experienceLevel} onValueChange={setExperienceLevel}>
                    <SelectTrigger id="experience">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="junior">Junior (1-2 years)</SelectItem>
                      <SelectItem value="mid">Mid-Level (3-5 years)</SelectItem>
                      <SelectItem value="senior">Senior (6+ years)</SelectItem>
                    </SelectContent>
                  </Select>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Button 
                  onClick={handleGenerate} 
                  disabled={!jobTitle || !jobDescription || isGenerating}
                  className="w-full gap-2 bg-gradient-to-r from-primary to-purple-600 hover:opacity-90 transition-opacity"
                  size="lg"
                >
                  {isGenerating ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Sparkles className="h-4 w-4" />
                      </motion.div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Generate Proposal
                    </>
                  )}
                </Button>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Preview Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="border-border h-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Preview
                  </CardTitle>
                  <CardDescription>Your AI-generated proposal</CardDescription>
                </div>
                <AnimatePresence>
                  {generatedProposal && isComplete && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                    >
                      <Badge variant="secondary" className="gap-1 bg-green-500/10 text-green-600 border-green-500/20">
                        <CheckCircle className="h-3 w-3" />
                        Ready
                      </Badge>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </CardHeader>
            <CardContent>
              <AnimatePresence mode="wait">
                {generatedProposal || isGenerating ? (
                  <motion.div
                    key="proposal"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="bg-muted/50 rounded-lg p-6 mb-4 min-h-[400px] max-h-[500px] overflow-y-auto border border-border">
                      {isGenerating ? (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <motion.div
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="flex gap-1"
                          >
                            <span className="h-2 w-2 rounded-full bg-primary" />
                            <span className="h-2 w-2 rounded-full bg-primary" />
                            <span className="h-2 w-2 rounded-full bg-primary" />
                          </motion.div>
                          <span>AI is crafting your proposal...</span>
                        </div>
                      ) : (
                        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                          {showTyping ? displayedText : generatedProposal}
                          {showTyping && !isComplete && (
                            <motion.span
                              animate={{ opacity: [1, 0] }}
                              transition={{ duration: 0.5, repeat: Infinity }}
                              className="inline-block w-2 h-4 bg-primary ml-1"
                            />
                          )}
                        </pre>
                      )}
                    </div>

                    {generatedProposal && isComplete && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-wrap gap-2"
                      >
                        <Button onClick={handleCopy} variant="outline" size="sm" className="gap-2 hover:bg-primary/10">
                          <Copy className="h-4 w-4" />
                          Copy
                        </Button>
                        <Button onClick={handleSave} variant="outline" size="sm" className="gap-2 hover:bg-primary/10">
                          <Save className="h-4 w-4" />
                          {savedToast ? 'Saved!' : 'Save'}
                        </Button>
                        <Button onClick={handleExportPDF} variant="outline" size="sm" className="gap-2 hover:bg-primary/10">
                          <Download className="h-4 w-4" />
                          Export PDF
                        </Button>
                        
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="gap-2 hover:bg-primary/10">
                              <FileText className="h-4 w-4" />
                              Save as Template
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Save as Template</DialogTitle>
                              <DialogDescription>
                                Give your template a name to reuse it later
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="space-y-2">
                                <Label htmlFor="templateName">Template Name</Label>
                                <Input
                                  id="templateName"
                                  placeholder="e.g., Web Development Proposal"
                                  value={templateName}
                                  onChange={(e) => setTemplateName(e.target.value)}
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button onClick={handleSaveTemplate} disabled={!templateName}>
                                Save Template
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </motion.div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div 
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center min-h-[400px] text-center"
                  >
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <div className="h-20 w-20 rounded-2xl bg-gradient-to-r from-primary/20 to-purple-600/20 flex items-center justify-center mb-4">
                        <Sparkles className="h-10 w-10 text-primary" />
                      </div>
                    </motion.div>
                    <h3 className="font-semibold text-lg mb-2">No proposal yet</h3>
                    <p className="text-sm text-muted-foreground max-w-sm">
                      Fill in the job details and click "Generate Proposal" to create your AI-powered proposal
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
