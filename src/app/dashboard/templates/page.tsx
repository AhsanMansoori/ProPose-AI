'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { FileText, Search, Trash2, Edit, Plus, FolderOpen, Eye, Copy, Clock } from 'lucide-react'
import Link from 'next/link'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useToast } from '@/components/ui/use-toast'

interface Template {
  id: number
  name: string
  category: string
  lastUsed: string
  usageCount: number
  preview: string
}

export default function TemplatesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null)
  const { toast } = useToast()

  const [templates, setTemplates] = useState<Template[]>([
    {
      id: 1,
      name: 'Web Development Proposal',
      category: 'Development',
      lastUsed: '2 days ago',
      usageCount: 12,
      preview: 'Dear Hiring Manager,\n\nI am excited to submit my proposal for your web development project. With extensive experience in modern web technologies...'
    },
    {
      id: 2,
      name: 'UI/UX Design Project',
      category: 'Design',
      lastUsed: '1 week ago',
      usageCount: 8,
      preview: 'Dear Client,\n\nThank you for considering me for your UI/UX design needs. I specialize in creating intuitive, user-centered designs...'
    },
    {
      id: 3,
      name: 'Mobile App Development',
      category: 'Development',
      lastUsed: '3 days ago',
      usageCount: 15,
      preview: 'Hello,\n\nI am thrilled to apply for your mobile app development project. My expertise in React Native and Flutter...'
    },
    {
      id: 4,
      name: 'SEO Optimization',
      category: 'Marketing',
      lastUsed: '5 days ago',
      usageCount: 6,
      preview: 'Dear Team,\n\nI would love to help improve your search engine rankings. With proven SEO strategies and analytics expertise...'
    },
    {
      id: 5,
      name: 'Brand Identity Design',
      category: 'Design',
      lastUsed: '1 week ago',
      usageCount: 10,
      preview: 'Hello,\n\nI am passionate about creating memorable brand identities. From logo design to complete brand guidelines...'
    },
    {
      id: 6,
      name: 'E-commerce Platform',
      category: 'Development',
      lastUsed: '4 days ago',
      usageCount: 9,
      preview: 'Dear Hiring Manager,\n\nI specialize in building scalable e-commerce solutions. With experience in Shopify, WooCommerce, and custom platforms...'
    }
  ])

  const filteredTemplates = templates.filter(template =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    template.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Development: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      Design: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
      Marketing: 'bg-green-500/10 text-green-500 border-green-500/20'
    }
    return colors[category] || 'bg-gray-500/10 text-gray-500 border-gray-500/20'
  }

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, string> = {
      Development: '💻',
      Design: '🎨',
      Marketing: '📈'
    }
    return icons[category] || '📄'
  }

  const handleDeleteTemplate = useCallback((id: number) => {
    // Connect to Supabase: deleteTemplate()
    setTemplates(prev => prev.filter(t => t.id !== id))
    toast({
      title: "Template deleted",
      description: "The template has been removed.",
    })
  }, [toast])

  const handleCopyTemplate = useCallback((template: Template) => {
    navigator.clipboard.writeText(template.preview)
    toast({
      title: "Copied to clipboard",
      description: "Template content has been copied.",
    })
  }, [toast])

  const totalUsage = templates.reduce((sum, t) => sum + t.usageCount, 0)

  return (
    <div className="container mx-auto p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-primary to-purple-600 flex items-center justify-center">
            <FolderOpen className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Templates</h1>
            <p className="text-muted-foreground">Manage and reuse your proposal templates</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{templates.length}</div>
              <p className="text-sm text-muted-foreground">Total Templates</p>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{totalUsage}</div>
              <p className="text-sm text-muted-foreground">Total Uses</p>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{new Set(templates.map(t => t.category)).size}</div>
              <p className="text-sm text-muted-foreground">Categories</p>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-4 mb-6"
      >
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Link href="/dashboard/proposals">
          <Button className="gap-2 bg-gradient-to-r from-primary to-purple-600">
            <Plus className="h-4 w-4" />
            Create New
          </Button>
        </Link>
      </motion.div>

      <AnimatePresence mode="wait">
        {filteredTemplates.length > 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredTemplates.map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="border-border hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <motion.div 
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="h-12 w-12 rounded-xl bg-gradient-to-r from-primary/20 to-purple-600/20 flex items-center justify-center text-2xl"
                      >
                        {getCategoryIcon(template.category)}
                      </motion.div>
                      <Badge variant="outline" className={getCategoryColor(template.category)}>
                        {template.category}
                      </Badge>
                    </div>
                    <CardTitle className="mt-4">{template.name}</CardTitle>
                    <CardDescription className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        Used {template.usageCount} times
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {template.lastUsed}
                      </span>
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="flex gap-2">
                    <Link href="/dashboard/proposals" className="flex-1">
                      <Button variant="outline" size="sm" className="w-full hover:bg-primary/10">
                        Use Template
                      </Button>
                    </Link>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setPreviewTemplate(template)}
                      className="hover:bg-primary/10"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleCopyTemplate(template)}
                      className="hover:bg-primary/10"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="sm" className="hover:bg-destructive/10 hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Template</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete "{template.name}"? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDeleteTemplate(template.id)}>
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Card className="border-border">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="h-20 w-20 rounded-2xl bg-gradient-to-r from-primary/20 to-purple-600/20 flex items-center justify-center mb-4">
                    <FileText className="h-10 w-10 text-primary" />
                  </div>
                </motion.div>
                <h3 className="font-semibold text-lg mb-2">No templates found</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {searchQuery ? 'Try a different search term' : 'Create your first template to get started'}
                </p>
                <Link href="/dashboard/proposals">
                  <Button className="gap-2 bg-gradient-to-r from-primary to-purple-600">
                    <Plus className="h-4 w-4" />
                    Create Template
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preview Dialog */}
      <Dialog open={!!previewTemplate} onOpenChange={() => setPreviewTemplate(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{previewTemplate?.name}</DialogTitle>
            <DialogDescription>
              Template preview
            </DialogDescription>
          </DialogHeader>
          <div className="bg-muted/50 rounded-lg p-6 max-h-[400px] overflow-y-auto">
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
              {previewTemplate?.preview}
            </pre>
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => previewTemplate && handleCopyTemplate(previewTemplate)}>
              <Copy className="h-4 w-4 mr-2" />
              Copy
            </Button>
            <Link href="/dashboard/proposals">
              <Button>Use Template</Button>
            </Link>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
