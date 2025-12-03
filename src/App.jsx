import React, { useState } from 'react';
import { Github, Linkedin, Mail, Menu, X, Brain, Code, Database, ChevronRight , Smartphone } from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const projects = [
    {
      title: "Prédiction des Prix de Voitures",
      description: "Développement d'un modèle de Machine Learning pour prédire les prix des voitures en fonction de leurs caractéristiques avec une haute précision.",
      tech: ["Python", "Scikit-learn", "Pandas", "XGBoost"]
    },
    {
      title: "Site Web de Restaurant",
      description: "Création d'un site web moderne et responsive pour un restaurant avec système de réservation en ligne et menu interactif.",
      tech: ["React", "Tailwind CSS", "JavaScript"]
    },
    {
      title: "Application Trading Alerts",
      description: "Application mobile Flutter pour recevoir des alertes de trading en temps réel et suivre les tendances des marchés financiers.",
      tech: ["Flutter", "Dart", "API REST", "Firebase"]
    }
  ];

  const skills = [
    { category: "Machine Learning", items: ["TensorFlow", "PyTorch", "Scikit-learn", "Keras"] },
    { category: "Programmation", items: ["Python", "JavaScript", "React", "SQL"] },
    { category: "Data Science", items: ["Pandas", "NumPy", "Matplotlib", "Jupyter"] },
    { category: "Outils", items: ["Git", "Docker", "Linux", "Google Colab"] }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Brain className="w-8 h-8 text-purple-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                MN
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="hover:text-purple-400 transition">Accueil</a>
              <a href="#about" className="hover:text-purple-400 transition">À propos</a>
              <a href="#projects" className="hover:text-purple-400 transition">Projets</a>
              <a href="#skills" className="hover:text-purple-400 transition">Compétences</a>
              <a href="#contact" className="hover:text-purple-400 transition">Contact</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-800/95 backdrop-blur-md">
            <div className="px-4 pt-2 pb-4 space-y-2">
              <a href="#home" className="block py-2 hover:text-purple-400 transition">Accueil</a>
              <a href="#about" className="block py-2 hover:text-purple-400 transition">À propos</a>
              <a href="#projects" className="block py-2 hover:text-purple-400 transition">Projets</a>
              <a href="#skills" className="block py-2 hover:text-purple-400 transition">Compétences</a>
              <a href="#contact" className="block py-2 hover:text-purple-400 transition">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8 inline-block">
            <div className="w-32 h-32 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-1 mx-auto">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-4xl font-bold">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">IA</span>
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            MEZOUAR Nadir
          </h1>
          <p className="text-xl md:text-2xl text-purple-300 mb-4">
            Étudiant en Intelligence Artificielle
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Passionné par le Machine Learning, le Deep Learning et l'innovation technologique
          </p>
          
          <div className="flex justify-center space-x-4">
            <a href="#contact" className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-full font-semibold transition flex items-center space-x-2">
              <span>Me contacter</span>
              <ChevronRight className="w-5 h-5" />
            </a>
            <a href="#projects" className="border border-purple-500 hover:bg-purple-500/10 px-6 py-3 rounded-full font-semibold transition">
              Voir mes projets
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">À propos de moi</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg text-gray-300 mb-4">
                Je suis étudiant passionné par l'Intelligence Artificielle et ses applications pratiques. 
                Mon parcours m'a permis d'explorer diverses facettes de l'IA, du Machine Learning au Deep Learning.
              </p>
              <p className="text-lg text-gray-300 mb-4">
                Je m'intéresse particulièrement à la vision par ordinateur, au traitement du langage naturel 
                et au développement de solutions innovantes basées sur l'IA.
              </p>
              <p className="text-lg text-gray-300">
                Mon objectif est de contribuer au développement de technologies qui ont un impact positif 
                sur la société et de continuer à apprendre dans ce domaine en constante évolution.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-6 rounded-xl border border-purple-500/20">
                <Code className="w-10 h-10 text-purple-400 mb-3" />
                <h3 className="font-semibold mb-2">Développement</h3>
                <p className="text-sm text-gray-400">Applications IA innovantes</p>
              </div>
              <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-6 rounded-xl border border-purple-500/20">
                <Brain className="w-10 h-10 text-purple-400 mb-3" />
                <h3 className="font-semibold mb-2">Machine Learning</h3>
                <p className="text-sm text-gray-400">Modèles prédictifs</p>
              </div>
              <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-6 rounded-xl border border-purple-500/20">
                <Database className="w-10 h-10 text-purple-400 mb-3" />
                <h3 className="font-semibold mb-2">Data Science</h3>
                <p className="text-sm text-gray-400">Analyse de données</p>
              </div>
              <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-6 rounded-xl border border-purple-500/20">
                <Smartphone  className="w-10 h-10 text-purple-400 mb-3" />
                <h3 className="font-semibold mb-2">Developpement Mobile </h3>
                <p className="text-sm text-gray-400">Flutter</p>
              </div>
            </div>
          </div>
        </div>
      </section>

     {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Mes Projets</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-slate-800/50 to-purple-900/20 p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition transform hover:-translate-y-2"
              >
                <h3 className="text-xl font-bold mb-3 text-purple-300">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span 
                      key={i}
                      className="bg-purple-500/20 px-3 py-1 rounded-full text-sm text-purple-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Compétences</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skillGroup, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-slate-800/50 to-purple-900/20 p-6 rounded-xl border border-purple-500/20"
              >
                <h3 className="text-xl font-bold mb-4 text-purple-300">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, i) => (
                    <span 
                      key={i}
                      className="bg-purple-600/30 hover:bg-purple-600/50 px-4 py-2 rounded-lg text-sm transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Contactez-moi</h2>
          <p className="text-lg text-gray-400 mb-12">
            Je suis toujours ouvert à de nouvelles opportunités et collaborations
          </p>
          
          <div className="flex justify-center space-x-6">
            <a 
              href="mailto:mezouarnadir95@gmail.com"
              className="bg-slate-800 hover:bg-slate-700 p-4 rounded-full transition transform hover:scale-110"
              aria-label="Email"
            >
              <Mail className="w-6 h-6" />
            </a>
            <a 
              href="https://github.com/Nadirmz"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800 hover:bg-slate-700 p-4 rounded-full transition transform hover:scale-110"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6" />
            </a>
            <a 
              href="https://www.linkedin.com/in/nadir-mezouar-b52122267/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800 hover:bg-slate-700 p-4 rounded-full transition transform hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-purple-500/20 bg-slate-900">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 MEZOUAR Nadir. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}