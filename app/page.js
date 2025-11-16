'use client'
import { useState, useEffect } from 'react';

export default function ColorfulPortfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);

  // Personal Information - UPDATE THESE
  const personalInfo = {
    name: "Alex Chen",
    title: "Creative Developer & UI/UX Designer",
    location: "Miami, Florida",
    email: "alex.chen@creative.dev",
    phone: "+1 (555) 987-6543",
    bio: "I'm a passionate developer who loves to create vibrant, user-friendly digital experiences. With a background in design and development, I bridge the gap between aesthetics and functionality.",
    tagline: "Creating colorful digital experiences that delight users",
    profileImage: "/api/placeholder/400/400"
  };

  // Colorful Social Links
  const socialLinks = [
    { name: "GitHub", url: "#", icon: "🚀", color: "from-purple-500 to-pink-500" },
    { name: "Dribbble", url: "#", icon: "🎨", color: "from-pink-500 to-red-500" },
    { name: "LinkedIn", url: "#", icon: "💼", color: "from-blue-500 to-cyan-500" },
    { name: "Instagram", url: "#", icon: "📸", color: "from-orange-500 to-pink-500" }
  ];

  // Colorful Skills with different gradients
  const skills = [
    {
      category: "Design & Creative",
      color: "from-pink-500 to-purple-500",
      items: [
        { name: "UI/UX Design", level: 90, icon: "🎨" },
        { name: "Figma", level: 88, icon: "🖌️" },
        { name: "Adobe Creative Suite", level: 82, icon: "📐" },
        { name: "Motion Design", level: 75, icon: "✨" }
      ]
    },
    {
      category: "Frontend Development",
      color: "from-blue-500 to-cyan-500",
      items: [
        { name: "React", level: 92, icon: "⚛️" },
        { name: "Next.js", level: 85, icon: "▲" },
        { name: "TypeScript", level: 80, icon: "🔷" },
        { name: "Tailwind CSS", level: 90, icon: "💨" }
      ]
    },
    {
      category: "Backend & Tools",
      color: "from-green-500 to-emerald-500",
      items: [
        { name: "Node.js", level: 85, icon: "🟢" },
        { name: "Python", level: 78, icon: "🐍" },
        { name: "MongoDB", level: 75, icon: "🍃" },
        { name: "Git", level: 90, icon: "📚" }
      ]
    }
  ];

  // Colorful Projects with different color themes
  const projects = [
    {
      id: 1,
      title: "Neon E-Commerce",
      description: "Vibrant e-commerce platform with animated product showcases",
      fullDescription: "A visually striking online store featuring gradient backgrounds, smooth animations, and an intuitive shopping experience.",
      image: "/api/placeholder/600/400",
      category: "web",
      color: "from-purple-500 to-pink-500",
      tech: ["Next.js", "Stripe", "Framer Motion", "Tailwind"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      year: "2024"
    },
    {
      id: 2,
      title: "Gradient Weather App",
      description: "Weather application with dynamic gradient backgrounds",
      fullDescription: "Beautiful weather app that changes colors based on temperature and conditions, with smooth transitions.",
      image: "/api/placeholder/600/400",
      category: "mobile",
      color: "from-blue-500 to-cyan-500",
      tech: ["React Native", "API Integration", "Reanimated"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      year: "2024"
    },
    {
      id: 3,
      title: "Colorful Task Manager",
      description: "Productivity app with color-coded tasks and categories",
      fullDescription: "Task management system where each category has its own color theme, making organization visual and intuitive.",
      image: "/api/placeholder/600/400",
      category: "web",
      color: "from-green-500 to-emerald-500",
      tech: ["Vue.js", "Firebase", "Chart.js"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
      year: "2023"
    },
    {
      id: 4,
      title: "Art Gallery Platform",
      description: "Digital art showcase with interactive color palettes",
      fullDescription: "Platform for artists to showcase their work with interactive color analysis and palette generation.",
      image: "/api/placeholder/600/400",
      category: "web",
      color: "from-orange-500 to-red-500",
      tech: ["Three.js", "Node.js", "MongoDB"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      year: "2023"
    },
    {
      id: 5,
      title: "Music Visualizer",
      description: "Audio-responsive visual experience with colorful patterns",
      fullDescription: "Web-based music visualizer that creates stunning colorful patterns synchronized with audio input.",
      image: "/api/placeholder/600/400",
      category: "creative",
      color: "from-indigo-500 to-purple-500",
      tech: ["Web Audio API", "Canvas", "React"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
      year: "2023"
    },
    {
      id: 6,
      title: "Brand Identity Generator",
      description: "AI-powered tool for generating color schemes and logos",
      fullDescription: "Machine learning tool that helps businesses create cohesive brand identities with perfect color combinations.",
      image: "/api/placeholder/600/400",
      category: "ai",
      color: "from-yellow-500 to-orange-500",
      tech: ["Python", "React", "OpenAI API"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
      year: "2022"
    }
  ];

  // Colorful Services
  const services = [
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "Creating beautiful, user-centered interfaces with vibrant color schemes",
      color: "bg-gradient-to-r from-pink-500 to-purple-500",
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"]
    },
    {
      icon: "💻",
      title: "Frontend Development",
      description: "Building responsive, animated web applications with modern frameworks",
      color: "bg-gradient-to-r from-blue-500 to-cyan-500",
      features: ["React Development", "Animation", "Performance", "Responsive Design"]
    },
    {
      icon: "📱",
      title: "Mobile Development",
      description: "Creating cross-platform mobile apps with smooth interactions",
      color: "bg-gradient-to-r from-green-500 to-emerald-500",
      features: ["React Native", "iOS/Android", "UI Components", "App Store"]
    },
    {
      icon: "✨",
      title: "Creative Coding",
      description: "Developing interactive experiences and visual artworks",
      color: "bg-gradient-to-r from-orange-500 to-red-500",
      features: ["Generative Art", "Animations", "WebGL", "Creative Solutions"]
    }
  ];

  // Colorful Stats
  const stats = [
    { number: "75+", label: "Colorful Projects", icon: "🎨", color: "from-pink-500 to-purple-500" },
    { number: "4+", label: "Years Creating", icon: "🚀", color: "from-blue-500 to-cyan-500" },
    { number: "50+", label: "Happy Clients", icon: "😊", color: "from-green-500 to-emerald-500" },
    { number: "200+", label: "Cups of Coffee", icon: "☕", color: "from-orange-500 to-red-500" }
  ];

  // Colorful Testimonials
  const testimonials = [
    {
      name: "Maya Rodriguez",
      role: "Creative Director",
      content: "Alex brought our brand to life with incredible color schemes and animations. The result was beyond our expectations!",
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "James Kim",
      role: "Startup Founder",
      content: "The vibrant design and smooth interactions made our product stand out in a crowded market. Highly recommended!",
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "Sarah Thompson",
      role: "Product Manager",
      content: "Working with Alex was a delight. Their attention to color theory and user experience is exceptional.",
      color: "from-green-500 to-emerald-500"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'projects', 'skills', 'testimonials', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 text-gray-800">
      {/* Colorful Header */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200/50">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              ALEX.C
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'services', 'projects', 'skills', 'testimonials', 'contact'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className={`transition-all duration-300 font-medium relative group ${
                    activeSection === section
                      ? 'text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-300 group-hover:w-full ${
                    activeSection === section ? 'w-full' : ''
                  }`}></span>
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 space-y-2 bg-white p-4 rounded-2xl shadow-xl border border-gray-200">
              {['home', 'about', 'services', 'projects', 'skills', 'testimonials', 'contact'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className="block py-3 px-4 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all duration-300 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}
            </div>
          )}
        </nav>
      </header>

      {/* Vibrant Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-pink-400/30 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-purple-400/30 rounded-full blur-xl animate-bounce"></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-blue-400/30 rounded-full blur-lg animate-ping"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          {/* Profile Image with Colorful Border */}
          <div className="relative mx-auto mb-8 w-32 h-32 md:w-40 md:h-40">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full animate-spin-slow"></div>
            <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl">👨‍💻</div>
                <div className="text-xs text-gray-500 mt-1">Your Photo</div>
              </div>
            </div>
          </div>

          <div className="inline-flex items-center bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full text-sm font-semibold mb-8 shadow-lg">
            <span className="w-2 h-2 bg-white rounded-full mr-2 animate-ping"></span>
            🎨 Available for Creative Projects
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Creative
            </span>
            <span className="block text-gray-800 mt-2">Developer</span>
          </h1>
          
          <p className="text-2xl md:text-3xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            {personalInfo.tagline}
          </p>

          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            {personalInfo.bio}
          </p>

          {/* Colorful CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button className="group bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center justify-center gap-3 font-bold text-lg">
              <span>View My Work</span>
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            
            <button className="group border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-2xl hover:border-purple-600 hover:text-purple-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 font-bold text-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Download CV</span>
            </button>
          </div>

          {/* Colorful Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`bg-gradient-to-br ${stat.color} p-6 rounded-2xl text-white shadow-xl transform hover:scale-105 transition-all duration-500`}
              >
                <div className="text-3xl font-black mb-2">{stat.number}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
                <div className="text-2xl mt-2">{stat.icon}</div>
              </div>
            ))}
          </div>

          {/* Colorful Social Links */}
          <div className="flex justify-center gap-6 mt-12">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${social.color} text-white flex items-center justify-center text-xl transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-lg hover:shadow-xl`}
                title={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-center mb-16 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              About Me
            </h2>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-xl text-gray-600 leading-relaxed">
                  {personalInfo.bio}
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "🎨", label: "UI/UX Design", value: "4+ Years" },
                    { icon: "💻", label: "Web Development", value: "5+ Years" },
                    { icon: "📱", label: "Mobile Apps", value: "3+ Years" },
                    { icon: "✨", label: "Creative Coding", value: "2+ Years" }
                  ].map((item, index) => (
                    <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-2xl text-center border border-purple-100">
                      <div className="text-2xl mb-2">{item.icon}</div>
                      <div className="font-semibold text-gray-800">{item.label}</div>
                      <div className="text-purple-600 text-sm">{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white rounded-2xl p-6 shadow-inner">
                    <h3 className="text-2xl font-bold mb-4 text-gray-800">My Philosophy</h3>
                    <p className="text-gray-600 leading-relaxed">
                      "I believe that great design should not only look beautiful but also create emotional connections. 
                      Color is a powerful tool that can evoke feelings, guide attention, and create memorable experiences."
                    </p>
                  </div>
                  
                  {/* Floating Elements */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-2xl rotate-12 shadow-lg flex items-center justify-center">
                    <span className="text-xl">💡</span>
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-cyan-400 rounded-2xl -rotate-12 shadow-lg flex items-center justify-center">
                    <span className="text-lg">🎯</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Colorful Services */}
      <section id="services" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            What I Offer
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center text-2xl text-white mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-600 text-sm">
                      <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Colorful Projects */}
      <section id="projects" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent">
            Colorful Projects
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div 
                key={project.id}
                className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Project Header with Gradient */}
                <div className={`h-48 bg-gradient-to-r ${project.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center text-white">
                    <div className="text-center">
                      <div className="text-4xl mb-2">🚀</div>
                      <div className="text-sm opacity-90">Project Preview</div>
                    </div>
                  </div>
                  
                  {/* Overlay Actions */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex gap-4">
                      <a href={project.liveUrl} className="bg-white text-gray-800 p-3 rounded-full hover:bg-gray-100 transition-colors transform hover:scale-110">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                      <a href={project.githubUrl} className="bg-white text-gray-800 p-3 rounded-full hover:bg-gray-100 transition-colors transform hover:scale-110">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                      ⭐ Featured
                    </div>
                  )}

                  {/* Year Badge */}
                  <div className="absolute top-4 right-4 bg-white/90 text-gray-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {project.year}
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.slice(0, 3).map((tech, index) => (
                      <span 
                        key={index} 
                        className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 text-xs px-3 py-1 rounded-full font-medium border border-purple-200"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 text-xs px-3 py-1 rounded-full font-medium border border-purple-200">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>

                  {/* View Details */}
                  <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 font-semibold shadow-lg">
                    View Case Study
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Colorful Skills */}
      <section id="skills" className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {skills.map((category, index) => (
              <div 
                key={index}
                className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100"
              >
                <div className={`w-full h-2 bg-gradient-to-r ${category.color} rounded-full mb-6`}></div>
                <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
                  {category.category}
                </h3>
                <div className="space-y-6">
                  {category.items.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-3 group">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <span className="text-xl transform group-hover:scale-110 transition-transform">{skill.icon}</span>
                          <span className="font-semibold text-gray-800">{skill.name}</span>
                        </div>
                        <span className="text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text font-bold">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div 
                          className={`bg-gradient-to-r ${category.color} h-2 rounded-full transition-all duration-1000 ease-out transform origin-left group-hover:scale-x-105`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Colorful Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Client Love
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${testimonial.color} rounded-2xl flex items-center justify-center text-2xl text-white mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                  "
                </div>
                
                <p className="text-gray-600 mb-8 text-lg leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${testimonial.color} rounded-full flex items-center justify-center text-white font-bold`}>
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">{testimonial.name}</div>
                    <div className="text-gray-500 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Colorful Contact */}
      <section id="contact" className="py-20 bg-gradient-to-br from-purple-500 to-pink-500 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-center mb-16">
              Let's Create Something Amazing
            </h2>
            
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <p className="text-xl text-purple-100 leading-relaxed">
                  Ready to bring your colorful ideas to life? Let's discuss your project and create something extraordinary together.
                </p>
                
                <div className="space-y-6">
                  {[
                    { icon: "📧", title: "Email", value: personalInfo.email, color: "from-blue-500 to-cyan-500" },
                    { icon: "📱", title: "Phone", value: personalInfo.phone, color: "from-green-500 to-emerald-500" },
                    { icon: "📍", title: "Location", value: personalInfo.location, color: "from-orange-500 to-red-500" }
                  ].map((contact, index) => (
                    <div key={index} className="flex items-center gap-6 group">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${contact.color} flex items-center justify-center text-2xl transform group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        {contact.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-lg">{contact.title}</div>
                        <div className="text-purple-100">{contact.value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social Links */}
                <div className="pt-8">
                  <h4 className="text-xl font-bold mb-6">Follow My Journey</h4>
                  <div className="flex gap-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.url}
                        className={`w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-xl transition-all duration-300 transform hover:scale-110 hover:bg-white/20`}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-3 text-white">Name</label>
                      <input 
                        type="text" 
                        className="w-full bg-white/10 border border-white/30 rounded-xl px-4 py-3 text-white placeholder-purple-200 focus:outline-none focus:border-white transition-all duration-300"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-3 text-white">Email</label>
                      <input 
                        type="email" 
                        className="w-full bg-white/10 border border-white/30 rounded-xl px-4 py-3 text-white placeholder-purple-200 focus:outline-none focus:border-white transition-all duration-300"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-3 text-white">Project Type</label>
                    <select className="w-full bg-white/10 border border-white/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white transition-all duration-300">
                      <option value="" className="text-gray-800">Select project type</option>
                      <option value="web" className="text-gray-800">Web Development</option>
                      <option value="mobile" className="text-gray-800">Mobile App</option>
                      <option value="design" className="text-gray-800">UI/UX Design</option>
                      <option value="creative" className="text-gray-800">Creative Project</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-3 text-white">Message</label>
                    <textarea 
                      rows="5"
                      className="w-full bg-white/10 border border-white/30 rounded-xl px-4 py-3 text-white placeholder-purple-200 focus:outline-none focus:border-white transition-all duration-300 resize-none"
                      placeholder="Tell me about your colorful project idea..."
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit"
                    className="w-full bg-white text-purple-600 py-4 rounded-xl hover:bg-purple-50 transition-all duration-300 transform hover:scale-105 font-bold text-lg shadow-lg hover:shadow-xl"
                  >
                    Send Message 🎨
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Colorful Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                Alex Chen
              </div>
              <p className="text-gray-400 text-lg max-w-md leading-relaxed">
                Creating vibrant digital experiences that make the world more colorful.
              </p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <div className="space-y-3">
                {['Home', 'About', 'Services', 'Projects', 'Skills', 'Contact'].map((link) => (
                  <a 
                    key={link}
                    href={`#${link.toLowerCase()}`} 
                    className="block text-gray-400 hover:text-white transition-colors hover:translate-x-2 transform duration-300"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
            
            {/* Connect */}
            <div>
              <h4 className="text-lg font-bold mb-6">Connect</h4>
              <div className="space-y-3">
                {socialLinks.map((social) => (
                  <a 
                    key={social.name}
                    href={social.url} 
                    className="block text-gray-400 hover:text-white transition-colors"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-center md:text-left mb-4 md:mb-0">
              <p>&copy; 2024 Alex Chen. Made with 💖 and lots of 🎨</p>
            </div>
            
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}