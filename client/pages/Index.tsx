import { Github, Linkedin, Instagram, Mail, Download, Eye, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from '@/components/ui/dialog';


const projects = [
  {
    title: 'CanFinity',
    description: 'AI-Powered Health App for Cancer Support',
    technologies: 'Flutter, MongoDB, FastAPI, Figma, API Integration',
    details: [
      'Developed a mobile app to support cancer patients with personalized wellness tools',
      'Included AI-based diet and workout plans, medication/therapy reminders',
      'Focused on mental health features including mood check-ins and guidance'
    ],
    images: [
      'https://cdn.builder.io/api/v1/image/assets%2Fcf41ac863b784285aa7fba7d597e7349%2F34841994b3fe4b94ad633addd5bbd924?format=webp&width=800',
      'https://cdn.builder.io/api/v1/image/assets%2Fcf41ac863b784285aa7fba7d597e7349%2F61c89764ddb64c1491d0e8645c704882?format=webp&width=800',
      'https://cdn.builder.io/api/v1/image/assets%2Fcf41ac863b784285aa7fba7d597e7349%2F9126704adfd345d589fe1cd87456467c?format=webp&width=800',
      'https://cdn.builder.io/api/v1/image/assets%2Fcf41ac863b784285aa7fba7d597e7349%2F0b61f90b45844bd2ad25ae634e851a04?format=webp&width=800'
    ],
    githubLink: 'https://github.com/Minnusathish/CanFinity'
  },
  {
    title: 'Walk With Me',
    description: 'Assistive Website for Diverse Disabilities',
    technologies: 'HTML, CSS, JavaScript, Flask',
    details: [
      'Created a navigation platform for visually challenged users and those with low vision or colour blindness',
      'Integrated a colour detection screen for users with colour blindness',
      'Designed a tapping-icon system for users with cerebral palsy and autism for easier interaction'
    ],
    githubLink: 'https://github.com/Minnusathish/WalkWithMe',
    hasVideo: true
  },
  {
    title: 'Community Fridge',
    description: 'JavaScript Web App',
    technologies: 'JavaScript, HTML, CSS',
    details: [
      'Developed a platform that connects people to nearby, available food, reducing food waste and supporting local communities.',
      'Created a dynamic community platform that uses location-based tracking to connect users with free, available food, minimizing waste and fostering local sharing.'
    ],
    images: [
      'https://cdn.builder.io/api/v1/image/assets%2Fcf41ac863b784285aa7fba7d597e7349%2F17d5d94d19d543f697d93bac628f4ae8?format=webp&width=800',
      'https://cdn.builder.io/api/v1/image/assets%2Fcf41ac863b784285aa7fba7d597e7349%2F5040527b5e0142578fccf30520f0371e?format=webp&width=800'
    ],
    githubLink: 'https://github.com/Minnusathish/The-Community-Fridge'
  },
  {
    title: 'PlantX',
    description: 'Smart Plant Care Website',
    technologies: 'Web Development, Image Recognition, Chatbot',
    details: [
      'Developed a website to identify seeds using image input and display relevant plant details',
      'Included reminder system for watering schedules tailored to plant type',
      'Integrated a chatbot for plant care FAQs and user support'
    ],
    images: [
      'https://cdn.builder.io/api/v1/image/assets%2Fcf41ac863b784285aa7fba7d597e7349%2F4eb94a455b4545218f65f09505a60a3e?format=webp&width=800'
    ],
    demoLink: 'https://lnkd.in/e7hyHCJ4'
  },
  {
    title: 'Community Postboard',
    description: 'Neighborhood Bulletin Board Platform',
    technologies: 'HTML, CSS, JavaScript, Web Development',
    details: [
      'Created a community platform for posting local messages and announcements',
      'Implemented user-friendly interface for posting and viewing community bulletins',
      'Designed responsive layout for easy community communication'
    ],
    images: [
      'https://cdn.builder.io/api/v1/image/assets%2Fcf41ac863b784285aa7fba7d597e7349%2F5131deedc6cc44ecbdab346d3e8cb660?format=webp&width=800'
    ],
    githubLink: 'https://github.com/Minnusathish/Community-Postboard'
  },
  {
    title: 'Personal Expense Tracker',
    description: 'Financial Management Web Application',
    technologies: 'HTML, CSS, JavaScript, Local Storage',
    details: [
      'Developed a comprehensive expense tracking system with category-wise analysis',
      'Implemented data visualization for expense monitoring and budget management',
      'Created intuitive interface for adding, editing, and viewing financial records'
    ],
    images: [
      'https://cdn.builder.io/api/v1/image/assets%2Fcf41ac863b784285aa7fba7d597e7349%2Fe561c013c44e4ab89f110dacf2517e0f?format=webp&width=800'
    ],
    githubLink: 'https://github.com/Minnusathish/Personal-Expense-Tracker'
  }
];

const skills = {
  languages: ['Python', 'Java', 'C', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
  softSkills: ['Communication', 'Team Work', 'Collaboration', 'Effective Thinking', 'Problem Solving', 'Leadership', 'Adaptability'],
  areas: ['Web Development', 'Database Management', 'UI/UX Design']
};

export default function Index() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-gray-800 hover:-translate-y-1 transition-all duration-300">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold">MINNU SATHISH</div>
            <div className="hidden md:flex space-x-8 items-center">
              <button onClick={() => scrollToSection('about')} className="hover:text-blue-400 hover:scale-110 transition-all duration-300">About</button>
              <button onClick={() => scrollToSection('projects')} className="hover:text-blue-400 hover:scale-110 transition-all duration-300">Projects</button>
              <button onClick={() => scrollToSection('skills')} className="hover:text-blue-400 hover:scale-110 transition-all duration-300">Skills</button>
              <button onClick={() => scrollToSection('qualifications')} className="hover:text-blue-400 hover:scale-110 transition-all duration-300">Qualifications</button>
              <a
                href="/resume.pdf"
                download="Minnu_Sathish_Resume.pdf"
                className="bg-gray-800 hover:bg-gray-700 hover:scale-105 px-4 py-2 rounded-lg flex items-center transition-all duration-300"
              >
                <Download className="w-4 h-4 mr-2" />
                Resume
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-20 min-h-screen flex items-center">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="lg:w-1/2 mb-12 lg:mb-0">
              <h1 className="text-[59px] font-bold mb-4 leading-tight">MINNU SATHISH</h1>
              <p className="text-xl text-gray-300 mb-[70px]">Aspiring Computer Science Student</p>
              
              {/* Social Links */}
              <div className="flex space-x-6 mb-8">
                <a href="mailto:minnusathish06@gmail.com" className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 hover:scale-125 hover:-translate-y-2 transition-all duration-300">
                  <Mail className="w-6 h-6" />
                </a>
                <a href="https://www.linkedin.com/in/minnu-sathish-28b29126a/" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 hover:scale-125 hover:-translate-y-2 transition-all duration-300">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="https://www.instagram.com/minnuusathish/" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 hover:scale-125 hover:-translate-y-2 transition-all duration-300">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="https://github.com/Minnusathish" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 hover:scale-125 hover:-translate-y-2 transition-all duration-300">
                  <Github className="w-6 h-6" />
                </a>
              </div>

              <Button onClick={() => scrollToSection('about')} className="bg-blue-600 hover:bg-blue-700 hover:scale-110 hover:-translate-y-1 text-white px-8 py-3 transition-all duration-300">
                <Eye className="w-5 h-5 mr-2" />
                Explore Journey
              </Button>
            </div>
            
            {/* Profile Photo */}
            <div className="lg:w-1/2 flex justify-center">
              <div className="w-80 h-80 rounded-full overflow-hidden hover:scale-110 hover:-translate-y-4 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/30">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fcf41ac863b784285aa7fba7d597e7349%2F64234b66eb4842b6a1afb486fac707cf?format=webp&width=800"
                  alt="Minnu Sathish"
                  className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 bg-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
          <div className="max-w-4xl mx-auto">
            <div className="text-lg text-gray-300 leading-relaxed">
              <p className="mb-6">
                <span style={{color: 'rgb(179, 179, 179)', fontSize: '16px', textAlign: 'center'}}>
                  I am a passionate engineering student who believes technology should serve people, not just systems. For me,
                  innovation matters only when it improves lives, connects communities, and reflects human values. I thrive in
                  collaborative spaces where diverse perspectives merge into solutions greater than any single idea. Whether in
                  academic projects or team challenges, I approach problems with curiosity, creativity, and a commitment to social
                  responsibility. I see engineering not as building machines, but as shaping experiences that empower others.
                  My goal is simple: create technology that leaves people better than it found them.
                </span>
              </p>
              <p className="mb-6">
                My journey in technology has led me to work on diverse projects ranging from AI-powered
                health applications to assistive websites for people with disabilities. I'm particularly
                interested in web development.
              </p>
              <p>
                I've completed internships and various certifications that have enhanced my technical skills 
                and industry knowledge. I'm always eager to learn new technologies and contribute to 
                meaningful projects that can make a positive impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="bg-gray-800 border-gray-700 hover:border-blue-500 hover:scale-105 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
                  <p className="text-blue-400 mb-3">{project.description}</p>
                  <p className="text-sm text-gray-400 mb-4">{project.technologies}</p>

                  {/* View Images Button */}
                  {project.images && (
                    <div className="mb-4">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 hover:-translate-y-1 transition-all duration-300 mb-4">
                            <Eye className="w-4 h-4 mr-2" />
                            View Images
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-6xl max-h-[90vh] overflow-auto bg-gray-900 border-gray-700">
                          <DialogTitle className="text-xl font-bold text-white mb-4">{project.title} Screenshots</DialogTitle>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {project.images.map((image, imgIndex) => (
                              <img
                                key={imgIndex}
                                src={image}
                                alt={`${project.title} screenshot ${imgIndex + 1}`}
                                className="w-full h-auto rounded-lg"
                              />
                            ))}
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  )}

                  <ul className="space-y-2 mb-4">
                    {project.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="text-gray-300 text-sm flex items-start">
                        <span className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>

                  {/* Project Links */}
                  <div className="flex gap-3 mt-4">
                    {project.githubLink && (
                      <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 hover:-translate-y-1 transition-all duration-300">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </Button>
                      </a>
                    )}
                    {project.demoLink && (
                      <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 hover:-translate-y-1 transition-all duration-300">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Demo
                        </Button>
                      </a>
                    )}
                    {project.hasVideo && (
                      <a href="https://drive.google.com/drive/u/1/folders/1QI7_wlLnh1BzUbM_nP2rxK5PqiVNIcWt" target="_blank" rel="noopener noreferrer">
                        <Button
                          size="sm"
                          className="bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 hover:-translate-y-1 transition-all duration-300"
                        >
                          📹 Video Demo
                        </Button>
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">Skills</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4 text-blue-400">Programming Languages</h3>
                  <div className="space-y-2">
                    {skills.languages.map((lang, index) => (
                      <div key={index} className="flex items-center">
                        <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                        <span className="text-gray-300">{lang}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4 text-green-400">Soft Skills</h3>
                  <div className="space-y-2">
                    {skills.softSkills.map((skill, index) => (
                      <div key={index} className="flex items-center">
                        <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                        <span className="text-gray-300">{skill}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4 text-purple-400">Areas of Interest</h3>
                  <div className="space-y-2">
                    {skills.areas.map((area, index) => (
                      <div key={index} className="flex items-center">
                        <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                        <span className="text-gray-300">{area}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications Section */}
      <section id="qualifications" className="py-20 bg-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">Qualifications</h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">Bachelor of Technology in Computer Science</h3>
                      <p className="text-blue-400">Toc H Institute of Science and Technology</p>
                    </div>
                    <span className="text-gray-400">2022 - 2026</span>
                  </div>
                  <p className="text-gray-300">CGPA: 8.31</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">Higher Secondary Education (12th)</h3>
                      <p className="text-blue-400">Chinmaya Vidyalaya Kannamaly</p>
                    </div>
                    <span className="text-gray-400">2022</span>
                  </div>
                  <p className="text-gray-300">Score: 86%</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">Secondary Education (10th)</h3>
                      <p className="text-blue-400">Chinmaya Vidyalaya Kannamaly</p>
                    </div>
                    <span className="text-gray-400">2020</span>
                  </div>
                  <p className="text-gray-300">Score: 92.8%</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold">MINNU SATHISH</h3>
              <p className="text-gray-400">Aspiring Computer Science Engineer</p>
            </div>
            <div className="flex space-x-6">
              <a href="mailto:minnusathish06@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/minnu-sathish-28b29126a/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/minnuusathish/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://github.com/Minnusathish" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2024 Minnu Sathish. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
