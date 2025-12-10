'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Plus, Eye, Edit, Trash2, GripVertical, ExternalLink, Upload, Image as ImageIcon, Palette, Globe } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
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
import { useToast } from '@/components/ui/use-toast'

interface Project {
  id: number
  title: string
  category: string
  description: string
  image: string
  views: number
  technologies: string[]
}

export default function PortfolioPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [projectTitle, setProjectTitle] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
  const [projectCategory, setProjectCategory] = useState('')
  const [projectTags, setProjectTags] = useState('')
  const { toast } = useToast()

  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      title: 'E-commerce Platform',
      category: 'Web Development',
      description: 'A full-featured e-commerce platform with payment integration',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      views: 234,
      technologies: ['React', 'Node.js', 'MongoDB']
    },
    {
      id: 2,
      title: 'Mobile Banking App',
      category: 'Mobile Design',
      description: 'Modern banking app with intuitive UX and secure transactions',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80',
      views: 189,
      technologies: ['React Native', 'Firebase', 'Stripe']
    },
    {
      id: 3,
      title: 'Brand Identity System',
      category: 'Branding',
      description: 'Complete brand identity including logo, colors, and guidelines',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
      views: 156,
      technologies: ['Figma', 'Illustrator', 'Photoshop']
    },
    {
      id: 4,
      title: 'SaaS Dashboard',
      category: 'Web Development',
      description: 'Analytics dashboard with real-time data visualization',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      views: 201,
      technologies: ['Next.js', 'TypeScript', 'Tailwind']
    },
    {
      id: 5,
      title: 'Fitness Tracking App',
      category: 'Mobile Development',
      description: 'Health and fitness tracking with workout plans',
      image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80',
      views: 178,
      technologies: ['Flutter', 'Firebase', 'HealthKit']
    },
    {
      id: 6,
      title: 'Restaurant Website',
      category: 'Web Design',
      description: 'Modern restaurant website with online ordering',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
      views: 143,
      technologies: ['WordPress', 'WooCommerce', 'CSS']
    }
  ])

  const handleAddProject = useCallback(() => {
    // Connect to Supabase: saveProject()
    const newProject: Project = {
      id: Date.now(),
      title: projectTitle,
      category: projectCategory,
      description: projectDescription,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      views: 0,
      technologies: projectTags.split(',').map(t => t.trim()).filter(Boolean)
    }
    setProjects(prev => [newProject, ...prev])
    setIsAddDialogOpen(false)
    setProjectTitle('')
    setProjectDescription('')
    setProjectCategory('')
    setProjectTags('')
    toast({
      title: "Project added",
      description: "Your project has been added to your portfolio.",
    })
  }, [projectTitle, projectDescription, projectCategory, projectTags, toast])

  const handleDeleteProject = useCallback((id: number) => {
    // Connect to Supabase: deleteProject()
    setProjects(prev => prev.filter(p => p.id !== id))
    toast({
      title: "Project deleted",
      description: "The project has been removed from your portfolio.",
    })
  }, [toast])

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Web Development': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      'Mobile Design': 'bg-purple-500/10 text-purple-500 border-purple-500/20',
      'Mobile Development': 'bg-green-500/10 text-green-500 border-green-500/20',
      'Branding': 'bg-orange-500/10 text-orange-500 border-orange-500/20',
      'Web Design': 'bg-pink-500/10 text-pink-500 border-pink-500/20',
    }
    return colors[category] || 'bg-gray-500/10 text-gray-500 border-gray-500/20'
  }

  const totalViews = projects.reduce((sum, p) => sum + p.views, 0)

  return (
    <div className="container mx-auto p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-primary to-purple-600 flex items-center justify-center">
              <Palette className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Portfolio Builder</h1>
              <p className="text-muted-foreground">Showcase your best work to potential clients</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Globe className="h-4 w-4" />
                  Preview Portfolio
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Portfolio Preview</DialogTitle>
                  <DialogDescription>
                    This is how your portfolio will appear to clients
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold mb-2">Your Name</h2>
                    <p className="text-muted-foreground">Full Stack Developer & Designer</p>
                    <div className="flex justify-center gap-4 mt-4 text-sm text-muted-foreground">
                      <span>{projects.length} Projects</span>
                      <span>•</span>
                      <span>{totalViews.toLocaleString()} Total Views</span>
                    </div>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    {projects.map((project) => (
                      <div key={project.id} className="rounded-lg border border-border overflow-hidden">
                        <img src={project.image} alt={project.title} className="w-full h-40 object-cover" />
                        <div className="p-4">
                          <h3 className="font-semibold">{project.title}</h3>
                          <p className="text-sm text-muted-foreground">{project.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <DialogFooter>
                  <Button className="gap-2">
                    <ExternalLink className="h-4 w-4" />
                    Publish Portfolio
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-gradient-to-r from-primary to-purple-600">
                  <Plus className="h-4 w-4" />
                  Add Project
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Project</DialogTitle>
                  <DialogDescription>
                    Add a new project to your portfolio
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Project Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g., E-commerce Platform"
                      value={projectTitle}
                      onChange={(e) => setProjectTitle(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input
                      id="category"
                      placeholder="e.g., Web Development"
                      value={projectCategory}
                      onChange={(e) => setProjectCategory(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your project..."
                      rows={4}
                      value={projectDescription}
                      onChange={(e) => setProjectDescription(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tags">Technologies (comma-separated)</Label>
                    <Input
                      id="tags"
                      placeholder="e.g., React, Node.js, MongoDB"
                      value={projectTags}
                      onChange={(e) => setProjectTags(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Project Images</Label>
                    <motion.div 
                      whileHover={{ scale: 1.01, borderColor: 'hsl(var(--primary))' }}
                      className="border-2 border-dashed border-border rounded-lg p-8 text-center transition-colors cursor-pointer"
                    >
                      <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        Click to upload images or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        PNG, JPG up to 10MB
                      </p>
                    </motion.div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddProject} disabled={!projectTitle || !projectCategory}>
                    Add Project
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </motion.div>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-4 mb-8"
      >
        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{projects.length}</div>
            <p className="text-sm text-muted-foreground">Total Projects</p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{totalViews.toLocaleString()}</div>
            <p className="text-sm text-muted-foreground">Total Views</p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{new Set(projects.map(p => p.category)).size}</div>
            <p className="text-sm text-muted-foreground">Categories</p>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence>
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="border-border group hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                <CardHeader className="p-0">
                  <div className="relative aspect-video overflow-hidden rounded-t-lg">
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="sm" variant="secondary" className="h-8 w-8 p-0 backdrop-blur-sm bg-background/80">
                        <GripVertical className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="absolute bottom-2 left-2">
                      <Badge className={`backdrop-blur-sm ${getCategoryColor(project.category)}`}>
                        {project.category}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <CardTitle className="mb-2">{project.title}</CardTitle>
                  <CardDescription className="mb-3 line-clamp-2">{project.description}</CardDescription>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Eye className="h-3 w-3" />
                    <span>{project.views} views</span>
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2 pt-0">
                  <Button variant="outline" size="sm" className="flex-1 gap-2 hover:bg-primary/10">
                    <Edit className="h-4 w-4" />
                    Edit
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="sm" className="hover:bg-destructive/10 hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Project</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{project.title}"? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDeleteProject(project.id)}>
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
