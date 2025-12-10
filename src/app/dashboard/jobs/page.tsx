'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Plus, Bell, Trash2, Edit, ExternalLink, Clock, DollarSign, Search, Sparkles, BellRing, Briefcase, TrendingUp, Star, MapPin, ChevronDown } from 'lucide-react'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Link from 'next/link'
import { useToast } from '@/components/ui/use-toast'

interface Alert {
  id: number
  name: string
  keywords: string
  frequency: string
  matchCount: number
  active: boolean
}

interface Job {
  id: number
  title: string
  budget: string
  posted: string
  proposals: number
  match: number
  description: string
  skills: string[]
  location: string
  category: string
  client: {
    name: string
    rating: number
    jobsPosted: number
  }
  isNew?: boolean
  isFeatured?: boolean
}

export default function JobAlertsPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [alertName, setAlertName] = useState('')
  const [keywords, setKeywords] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [visibleJobs, setVisibleJobs] = useState(5)
  const { toast } = useToast()

  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: 1,
      name: 'React Developer Jobs',
      keywords: 'React, Next.js, TypeScript',
      frequency: 'Daily',
      matchCount: 12,
      active: true
    },
    {
      id: 2,
      name: 'UI/UX Design Projects',
      keywords: 'UI, UX, Figma, Design',
      frequency: 'Daily',
      matchCount: 8,
      active: true
    },
    {
      id: 3,
      name: 'Full Stack Opportunities',
      keywords: 'Full Stack, Node.js, MongoDB',
      frequency: 'Weekly',
      matchCount: 15,
      active: false
    }
  ])

  const matchedJobs: Job[] = [
    {
      id: 1,
      title: 'Senior React Developer for SaaS Platform',
      budget: '$8,000 - $15,000',
      posted: '2 hours ago',
      proposals: 12,
      match: 95,
      description: 'Looking for an experienced React developer to build a modern SaaS dashboard with real-time features and analytics.',
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
      location: 'Remote',
      category: 'Development',
      client: {
        name: 'TechCorp Inc.',
        rating: 4.8,
        jobsPosted: 45
      },
      isNew: true,
      isFeatured: true
    },
    {
      id: 2,
      title: 'UI/UX Designer for Mobile App',
      budget: '$5,000 - $10,000',
      posted: '5 hours ago',
      proposals: 8,
      match: 88,
      description: 'We need a talented UI/UX designer to create an intuitive mobile app interface for our health tracking application.',
      skills: ['Figma', 'UI Design', 'Mobile Design', 'Prototyping'],
      location: 'Remote',
      category: 'Design',
      client: {
        name: 'StartupXYZ',
        rating: 4.6,
        jobsPosted: 12
      },
      isNew: true
    },
    {
      id: 3,
      title: 'Full Stack Developer for E-commerce',
      budget: '$10,000 - $20,000',
      posted: '1 day ago',
      proposals: 15,
      match: 92,
      description: 'Seeking a full stack developer to build a custom e-commerce platform with payment integration and inventory management.',
      skills: ['Node.js', 'React', 'MongoDB', 'Stripe'],
      location: 'Remote',
      category: 'Development',
      client: {
        name: 'E-Shop Solutions',
        rating: 4.9,
        jobsPosted: 28
      },
      isFeatured: true
    },
    {
      id: 4,
      title: 'Brand Identity Designer',
      budget: '$3,000 - $6,000',
      posted: '3 hours ago',
      proposals: 6,
      match: 85,
      description: 'Looking for a creative designer to develop our complete brand identity including logo, colors, and guidelines.',
      skills: ['Logo Design', 'Brand Strategy', 'Illustrator', 'Typography'],
      location: 'Remote',
      category: 'Design',
      client: {
        name: 'NewStartup',
        rating: 4.5,
        jobsPosted: 8
      },
      isNew: true
    },
    {
      id: 5,
      title: 'Python Backend Developer',
      budget: '$7,000 - $14,000',
      posted: '6 hours ago',
      proposals: 10,
      match: 90,
      description: 'Need an experienced Python developer to build scalable APIs and data processing pipelines for our analytics platform.',
      skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
      location: 'Remote',
      category: 'Development',
      client: {
        name: 'DataTech Solutions',
        rating: 4.7,
        jobsPosted: 32
      }
    },
    {
      id: 6,
      title: 'SEO & Content Marketing Specialist',
      budget: '$2,000 - $4,000',
      posted: '8 hours ago',
      proposals: 5,
      match: 78,
      description: 'Looking for an SEO expert to improve our organic search rankings and develop content marketing strategies.',
      skills: ['SEO', 'Content Strategy', 'Google Analytics', 'Copywriting'],
      location: 'Remote',
      category: 'Marketing',
      client: {
        name: 'GrowthAgency',
        rating: 4.4,
        jobsPosted: 15
      }
    },
    {
      id: 7,
      title: 'React Native Mobile Developer',
      budget: '$6,000 - $12,000',
      posted: '4 hours ago',
      proposals: 9,
      match: 93,
      description: 'Need an experienced React Native developer to build a cross-platform mobile application with offline support.',
      skills: ['React Native', 'TypeScript', 'Redux', 'Firebase'],
      location: 'Remote',
      category: 'Development',
      client: {
        name: 'MobileFirst Inc.',
        rating: 4.8,
        jobsPosted: 22
      },
      isNew: true,
      isFeatured: true
    }
  ]

  const filteredJobs = matchedJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || job.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const displayedJobs = filteredJobs.slice(0, visibleJobs)

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Development: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      Design: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
      Marketing: 'bg-green-500/10 text-green-500 border-green-500/20'
    }
    return colors[category] || 'bg-gray-500/10 text-gray-500 border-gray-500/20'
  }

  const getMatchColor = (match: number) => {
    if (match >= 90) return 'bg-green-500/10 text-green-500 border-green-500/20'
    if (match >= 80) return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
    return 'bg-gray-500/10 text-gray-500 border-gray-500/20'
  }

  const handleAddAlert = useCallback(() => {
    // Connect to Supabase: createJobAlert()
    const newAlert: Alert = {
      id: Date.now(),
      name: alertName,
      keywords,
      frequency: 'Daily',
      matchCount: 0,
      active: true
    }
    setAlerts(prev => [newAlert, ...prev])
    setIsAddDialogOpen(false)
    setAlertName('')
    setKeywords('')
    toast({
      title: "Alert created",
      description: "You'll be notified when new matching jobs are posted.",
    })
  }, [alertName, keywords, toast])

  const handleDeleteAlert = useCallback((id: number) => {
    // Connect to Supabase: deleteJobAlert()
    setAlerts(prev => prev.filter(a => a.id !== id))
    toast({
      title: "Alert deleted",
      description: "The job alert has been removed.",
    })
  }, [toast])

  const handleLoadMore = useCallback(() => {
    setVisibleJobs(prev => prev + 3)
  }, [])

  const newJobsCount = matchedJobs.filter(j => j.isNew).length
  const featuredCount = matchedJobs.filter(j => j.isFeatured).length

  return (
    <div className="container mx-auto p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-primary to-purple-600 flex items-center justify-center">
              <BellRing className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Job Alerts</h1>
              <p className="text-muted-foreground">Stay updated with jobs matching your skills</p>
            </div>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-gradient-to-r from-primary to-purple-600">
                <Plus className="h-4 w-4" />
                Create Alert
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Job Alert</DialogTitle>
                <DialogDescription>
                  Set up a new alert to get notified about matching jobs
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="alertName">Alert Name</Label>
                  <Input
                    id="alertName"
                    placeholder="e.g., React Developer Jobs"
                    value={alertName}
                    onChange={(e) => setAlertName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="keywords">Keywords</Label>
                  <Input
                    id="keywords"
                    placeholder="e.g., React, Next.js, TypeScript"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAlert} disabled={!alertName || !keywords}>
                  Create Alert
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                <div className="text-2xl font-bold">{matchedJobs.length}</div>
              </div>
              <p className="text-sm text-muted-foreground">Matched Jobs</p>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-500" />
                <div className="text-2xl font-bold">{newJobsCount}</div>
              </div>
              <p className="text-sm text-muted-foreground">New Today</p>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <div className="text-2xl font-bold">{featuredCount}</div>
              </div>
              <p className="text-sm text-muted-foreground">Featured</p>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-purple-500" />
                <div className="text-2xl font-bold">{alerts.filter(a => a.active).length}</div>
              </div>
              <p className="text-sm text-muted-foreground">Active Alerts</p>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      <Tabs defaultValue="matches" className="space-y-6">
        <TabsList>
          <TabsTrigger value="matches">Matched Jobs ({filteredJobs.length})</TabsTrigger>
          <TabsTrigger value="alerts">My Alerts ({alerts.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="matches" className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row gap-4 mb-4"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Development">Development</SelectItem>
                <SelectItem value="Design">Design</SelectItem>
                <SelectItem value="Marketing">Marketing</SelectItem>
              </SelectContent>
            </Select>
          </motion.div>

          <AnimatePresence>
            {displayedJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="border-border hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <CardTitle className="text-xl group-hover:text-primary transition-colors">{job.title}</CardTitle>
                          {job.isNew && (
                            <Badge className="bg-green-500/10 text-green-500 border-green-500/20">New</Badge>
                          )}
                          {job.isFeatured && (
                            <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">
                              <Star className="h-3 w-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                          <Badge variant="outline" className={`ml-auto ${getMatchColor(job.match)}`}>
                            {job.match}% match
                          </Badge>
                        </div>
                        <CardDescription className="flex items-center gap-4 text-sm flex-wrap">
                          <span className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3 text-green-500" />
                            {job.budget}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-blue-500" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-orange-500" />
                            {job.posted}
                          </span>
                          <span>{job.proposals} proposals</span>
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className={getCategoryColor(job.category)}>
                        {job.category}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{job.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-border">
                      <div className="flex-1">
                        <p className="text-sm font-medium">{job.client.name}</p>
                        <p className="text-xs text-muted-foreground">
                          ⭐ {job.client.rating} • {job.client.jobsPosted} jobs posted
                        </p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Link href={`/dashboard/proposals?job=${encodeURIComponent(job.title)}&description=${encodeURIComponent(job.description)}`} className="flex-1">
                      <Button className="w-full gap-2 bg-gradient-to-r from-primary to-purple-600 hover:opacity-90">
                        <Sparkles className="h-4 w-4" />
                        Generate Proposal
                      </Button>
                    </Link>
                    <Button variant="outline" size="icon" className="hover:bg-primary/10">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>

          {displayedJobs.length < filteredJobs.length && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <Button variant="outline" className="gap-2" onClick={handleLoadMore}>
                <ChevronDown className="h-4 w-4" />
                Load More Jobs ({filteredJobs.length - displayedJobs.length} remaining)
              </Button>
            </motion.div>
          )}

          {filteredJobs.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Card className="border-border">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="h-20 w-20 rounded-2xl bg-gradient-to-r from-primary/20 to-purple-600/20 flex items-center justify-center mb-4">
                      <Search className="h-10 w-10 text-primary" />
                    </div>
                  </motion.div>
                  <h3 className="font-semibold text-lg mb-2">No jobs found</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Try adjusting your search or filters
                  </p>
                  <Button variant="outline" onClick={() => { setSearchQuery(''); setCategoryFilter('all'); }}>
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence>
              {alerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="border-border hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <motion.div
                          animate={alert.active ? { scale: [1, 1.1, 1] } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Bell className={`h-8 w-8 ${alert.active ? 'text-primary' : 'text-muted-foreground'}`} />
                        </motion.div>
                        <Badge variant={alert.active ? 'default' : 'secondary'} className={alert.active ? 'bg-green-500/10 text-green-500 border-green-500/20' : ''}>
                          {alert.active ? 'Active' : 'Paused'}
                        </Badge>
                      </div>
                      <CardTitle className="mt-4">{alert.name}</CardTitle>
                      <CardDescription>
                        {alert.keywords}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Frequency:</span>
                          <span className="font-medium">{alert.frequency}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Matches:</span>
                          <span className="font-medium">{alert.matchCount} jobs</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex gap-2">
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
                            <AlertDialogTitle>Delete Alert</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete "{alert.name}"? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeleteAlert(alert.id)}>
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

          {alerts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Card className="border-border">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="h-20 w-20 rounded-2xl bg-gradient-to-r from-primary/20 to-purple-600/20 flex items-center justify-center mb-4">
                      <Bell className="h-10 w-10 text-primary" />
                    </div>
                  </motion.div>
                  <h3 className="font-semibold text-lg mb-2">No alerts yet</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Create your first job alert to get notified
                  </p>
                  <Button className="gap-2 bg-gradient-to-r from-primary to-purple-600" onClick={() => setIsAddDialogOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Create Alert
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
