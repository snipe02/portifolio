// App.jsx - Complete Version with All Working Links and Real Images
import React, { useState, useEffect } from 'react';
import './index.css';
import Project from './assets/componentes/ProjectCard';
function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    const whatsappMessage = `Olá Lucas, vim pelo seu portfólio!%0A%0A*Nome:* ${name}%0A*Email:* ${email}%0A*Mensagem:* ${message}`;
    const phoneNumber = "86994811716";
    const whatsappUrl = `https://wa.me/55${phoneNumber}?text=${whatsappMessage}`;

    window.open(whatsappUrl, '_blank');
    e.target.reset();
  };

  // Smooth scroll function
  const smoothScrollTo = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      const offsetTop = element.offsetTop - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  // Handle navigation clicks
  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setMenuOpen(false);
    smoothScrollTo(sectionId);
  };

  // Effect for typing animation
  useEffect(() => {
    const heroTitle = document.querySelector('.hero-text h1');
    if (heroTitle && heroTitle.textContent) {
      const text = heroTitle.textContent;
      heroTitle.textContent = '';
      let i = 0;
      const typeWriter = () => {
        if (i < text.length) {
          heroTitle.textContent += text.charAt(i);
          i++;
          setTimeout(typeWriter, 100);
        }
      };
      const typingTimer = setTimeout(typeWriter, 500);
      return () => clearTimeout(typingTimer);
    }
  }, []);

  // Effect for scroll animations and event listeners
  useEffect(() => {
    // Prevent zoom on inputs in iOS
    const preventZoom = (e) => {
      if (e.touches && e.touches.length > 1) {
        e.preventDefault();
      }
    };
    document.addEventListener('gesturestart', preventZoom);

    // Header scroll effect
    const handleScroll = () => {
      const header = document.getElementById('main-header');
      if (header) {
        if (window.scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
      
      // Animation on scroll
      const elements = document.querySelectorAll('.about-image, .about-text, .section-title, .education-item, .project-card, .contact-form, footer p');
      elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        if (elementPosition < screenPosition) {
          element.classList.add('animated');
        }
      });

      // Update active nav link based on scroll position
      const sections = ['home', 'about', 'education', 'projects', 'contact'];
      let currentSection = '';
      
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            currentSection = section;
          }
        }
      });

      // Remove active class from all nav links
      const navLinks = document.querySelectorAll('.nav-links a');
      navLinks.forEach(link => {
        link.classList.remove('active');
      });

      // Add active class to current section link
      if (currentSection) {
        const activeLink = document.querySelector(`.nav-links a[href="#${currentSection}"]`);
        if (activeLink) {
          activeLink.classList.add('active');
        }
      }
    };

    // Handle initial load - check if there's a hash in URL
    const handleLoad = () => {
      const aboutText = document.querySelector('.about-text');
      const aboutImage = document.querySelector('.about-image');
      if (aboutText) aboutText.classList.add('animated');
      if (aboutImage) aboutImage.classList.add('animated');
      handleScroll();
      
      // Check if there's a hash in URL and scroll to it
      if (window.location.hash) {
        const targetId = window.location.hash.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          setTimeout(() => {
            const offsetTop = targetElement.offsetTop - 70;
            window.scrollTo({
              top: offsetTop,
              behavior: 'smooth'
            });
          }, 100);
        }
      }
    };

    // Add event listeners
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('load', handleLoad);
    
    handleLoad();

    return () => {
      document.removeEventListener('gesturestart', preventZoom);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  // Effect to handle body scroll lock when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Effect to close menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && menuOpen) {
        setMenuOpen(false);
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [menuOpen]);

  return (
    <>
      <header id="main-header">
        <nav>
          <a href="#home" className="logo" onClick={(e) => handleNavClick(e, 'home')}>Meu Portifólio</a>
          <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
            <li><a href="#home" onClick={(e) => handleNavClick(e, 'home')}>Início</a></li>
            <li><a href="#about" onClick={(e) => handleNavClick(e, 'about')}>Sobre Mim</a></li>
            <li><a href="#education" onClick={(e) => handleNavClick(e, 'education')}>Formação</a></li>
            <li><a href="#projects" onClick={(e) => handleNavClick(e, 'projects')}>Projetos</a></li>
            <li><a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Contato</a></li>
            <li><a href="/Curriculo_lucas2026.pdf" download="Curriculo_lucas2026.pdf">Currículo</a></li>
          </ul>
          <button className="hamburger" onClick={toggleMenu} aria-label="Menu">
            <i className="fas fa-bars"></i>
          </button>
          <button className={`close-menu ${menuOpen ? 'active' : ''}`} onClick={toggleMenu} aria-label="Close menu">
            <i className="fas fa-times"></i>
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Olá, sou <span style={{ color: "var(--accent)" }}>Lucas Henrique</span></h1>
            <p>Desenvolvedor Full Stack com paixão por criar soluções digitais inovadoras e eficientes que melhoram a experiência do usuário. Contribuindo para projetos inovadores e desafiadores.</p>
            <div className="hero-buttons">
              <a href="#projects" className="cta-button" onClick={(e) => handleNavClick(e, 'projects')}>Ver Projetos</a>
              <a href="/Curriculo_lucas2026.pdf" download="Curriculo_lucas2026.pdf" className="cta-button">Ver Currículo</a>
            </div>
          </div>
          <div className="hero-image">
            {/* COLOQUE O CAMINHO CORRETO DA SUA FOTO DE PERFIL AQUI */}
            <img src="/src/assets/perfil.fot.jpeg" alt="Lucas Henrique - Desenvolvedor" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="about-container">
          <div className="about-image">
            {/* COLOQUE O CAMINHO CORRETO DA SUA FOTO DA SEÇÃO SOBRE AQUI */}
            <img src="/src/assets/big.jpeg" alt="Lucas Henrique" />
          </div>
          <div className="about-text">
            <h2>Sobre Mim</h2>
            <p>Olá, meu nome é Lucas Henrique. Sou formado em Técnico em Desenvolvimento de Sistemas e atualmente estou cursando Tecnologia em Sistemas para Internet (TSI) e Análise e Desenvolvimento de Sistemas (ADS). Estou em busca da minha primeira oportunidade de estágio em TI.</p>
            <p>Sou uma pessoa dedicada e comprometida, sempre buscando evoluir e aprimorar meus conhecimentos na área de Tecnologia da Informação. Tenho especial interesse em oportunidades de estágio que me permitam aplicar e ampliar minhas habilidades técnicas, contribuindo para projetos inovadores e desafiadores. Aplicar meus conhecimentos em projetos práticos, aprender novas tecnologias e metodologias. Contribuir com ideias inovadoras para desafios reais. Sou especialmente motivado a trabalhar em ambientes que valorizam a criatividade, a colaboração e soluções eficientes. Vamos conversar? Estou aberto a trocar ideias e encarar desafios.</p>
            <p>Hello, my name is Lucas Henrique. I have a degree in Systems Development and am currently studying Internet Systems Technology (TSI) and Systems Analysis and Development (ADS). I am looking for my first internship opportunity in IT.</p>
            <p>I am a dedicated and committed person, always seeking to evolve and improve my knowledge in the area of Information Technology. I am particularly interested in internship opportunities that allow me to apply and expand my technical skills, contributing to innovative and challenging projects.</p>

            <div className="skills">
              <h3>Minhas Habilidades</h3>
              <div className="skills-list">
                <span className="skill-item">JavaScript</span>
                <span className="skill-item">React</span>
                <span className="skill-item">React Native</span>
                <span className="skill-item">.NET</span>
                <span className="skill-item">C#</span>
                <span className="skill-item">C++</span>
                <span className="skill-item">Node.js</span>
                <span className="skill-item">Python</span>
                <span className="skill-item">HTML/CSS</span>
                <span className="skill-item">SQL Server</span>
                <span className="skill-item">Spring Boot</span>
                <span className="skill-item">MySQL</span>
                <span className="skill-item">Git</span>
                <span className="skill-item">Java</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="education" id="education">
        <h2 className="section-title">Formação Acadêmica</h2>
        <div className="education-container">
          <div className="education-item">
            <div className="education-icon">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <div className="education-content">
              <h3>Análise e Desenvolvimento de Sistemas</h3>
              <span className="institution">Centro Universidade Unigrande</span>
              <span className="period">2024 - 2026 (Cursando) 4º período</span>
              <span className="period">Teresina PI</span>
            </div>
          </div>

          <div className="education-item">
            <div className="education-icon">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <div className="education-content">
              <h3>Técnico em Desenvolvimento de Sistemas</h3>
              <span className="institution">Instituto Federal do Piauí</span>
              <span className="period">2022 - 2023 (Concluído) ✅</span>
              <span className="period">Teresina PI</span>
            </div>
          </div>

          <div className="education-item">
            <div className="education-icon">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <div className="education-content">
              <h3>Tecnologia em Sistemas para Internet</h3>
              <span className="institution">Universidade Estadual do Piauí</span>
              <span className="period">2024 - 2026 (Cursando) 3º período</span>
              <span className="period">Teresina PI</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section - All 6 Projects with Working Links */}
      <section className="projects" id="projects">
        <h2 className="section-title">Meus Projetos</h2>
        <div className="projects-container">
          <div className="projects-grid">
            {/* Projeto 1 - Monte seu Açaí */}
            <div className="project-card">
              <div className="project-image">
                <img src="/src/assets/acaii.jpeg" alt="Monte seu açai" />
              </div>
              <div className="project-info">
                <h3>Monte o Seu Açaí</h3>
                <p>Criei um website que permite ao usuário personalizar um açaí, escolhendo tamanhos, frutas, coberturas e complementos.</p>
                <div className="tech-stack">
                  <span>JavaScript</span>
                  <span>HTML</span>
                  <span>CSS</span>
                </div>
                <div className="project-links">
                  <a href="https://websitedoces.netlify.app/" className="cta-button" target="_blank" rel="noopener noreferrer">Ver Projeto</a>
                  <a href="https://github.com/snipe02/monte-seu-acai" className="github-link" target="_blank" rel="noopener noreferrer"></a>
                </div>
              </div>
            </div>

            {/* Projeto 2 - Sistema de Cadastro */}
            <div className="project-card">
              <div className="project-image">
                <img src="/src/assets/cadastra-me.png" alt="Cadastro Cliente" />
              </div>
              <div className="project-info">
                <h3>Sistema de Cadastro</h3>
                <p>Um sistema web simples feito com HTML, CSS, JavaScript e PHP, que permite cadastrar clientes (com código, nome e idade) e salvar essas informações em um banco de dados MySQL.</p>
                <div className="tech-stack">
                  <span>CSS</span>
                  <span>HTML</span>
                  <span>PHP</span>
                  <span>MySQL</span>
                  <span>JavaScript</span>
                </div>
                <div className="project-links">
                  <a href="https://snipe02.github.io/cadastro/" className="cta-button" target="_blank" rel="noopener noreferrer">Ver Projeto</a>
                  <a href="https://github.com/snipe02/cadastro" className="github-link" target="_blank" rel="noopener noreferrer"></a>
                </div>
              </div>
            </div>

            {/* Projeto 3 - Ciclismo Inscrição 2025 */}
            <div className="project-card">
              <div className="project-image">
                <img src="/src/assets/ins.jpeg" alt="ciclismo" />
              </div>
              <div className="project-info">
                <h3>Ciclismo Inscrição 2025</h3>
                <p>A intenção do site é fazer a inscrição por esse link para que todos possam ver em tempo real quantos já estão inscritos. Assim podemos nos organizar e esperar todos os participantes na saída.</p>
                <div className="tech-stack">
                  <span>HTML</span>
                  <span>JS</span>
                  <span>Firebase</span>
                  <span>CSS</span>
                </div>
                <div className="project-links">
                  <a href="https://ciclismo.netlify.app/" className="cta-button" target="_blank" rel="noopener noreferrer">Ver Projeto</a>
                  <a href="https://github.com/snipe02/ciclismo-inscricao" className="github-link" target="_blank" rel="noopener noreferrer"></a>
                </div>
              </div>
            </div>

            {/* Projeto 4 - Curso Programação 2025 */}
            <div className="project-card">
              <div className="project-image">
                <img src="/src/assets/ft2.jpeg" alt="curso programação 2025" />
              </div>
              <div className="project-info">
                <h3>Curso Programação 2025</h3>
                <p>Principais objetivos do site: trata de um site de venda de cursos de programação com foco em desenvolvimento back-end e front-end. Oferece um pacote completo de programação do básico ao avançado por R$ 500. Inclui acesso a mais de 100 aulas, materiais exclusivos e certificados gratuitos.</p>
                <div className="tech-stack">
                  <span>HTML</span>
                  <span>JS</span>
                  <span>Firebase</span>
                  <span>CSS</span>
                </div>
                <div className="project-links">
                  <a href="https://curso-full-stack.netlify.app/" className="cta-button" target="_blank" rel="noopener noreferrer">Ver Projeto</a>
                  <a href="https://github.com/snipe02/curso-programacao" className="github-link" target="_blank" rel="noopener noreferrer"></a>
                </div>
              </div>
            </div>

            {/* Projeto 5 - Hora do Lanche */}
            <div className="project-card">
              <div className="project-image">
                <img src="/src/assets/lanchonet.jpeg" alt="lanchonet" />
              </div>
              <div className="project-info">
                <h3>Hora do Lanche</h3>
                <p>Este site é um cardápio digital interativo para um restaurante/lanchonete, permitindo que os clientes visualizem o menu por categorias, personalizem itens (como hambúrgueres), adicionem ao carrinho e finalizem o pedido fornecendo seus dados. O pedido pode ser enviado por WhatsApp ou gerado em PDF. O design é simples e focado na funcionalidade de pedidos online, com destaque para o delivery.</p>
                <div className="tech-stack">
                  <span>HTML</span>
                  <span>JS</span>
                  <span>CSS</span>
                </div>
                <div className="project-links">
                  <a href="https://oficinalanche.netlify.app/" className="cta-button" target="_blank" rel="noopener noreferrer">Ver Projeto</a>
                  <a href="https://github.com/snipe02/hora-do-lanche" className="github-link" target="_blank" rel="noopener noreferrer"></a>
                </div>
              </div>
            </div>

            {/* Projeto 6 - Django e Python */}
            <div className="project-card">
              <div className="project-image">
                <img src="/src/assets/deg.jpeg" alt="Projeto em andamento" />
              </div>
              <div className="project-info">
                <h3>Django e Python</h3>
                <p>É um sistema básico de cadastro via formulário (nome e idade). Listagem dos usuários cadastrados em uma tabela.</p>
                <p>Para rodar este sistema, salve o código e use os seguintes comandos:</p>
                <p>1º Use "ls" para saber se está na pasta correta<br />
                2º cd \projeto_cad_usuarios<br />
                3º Verifique se manage.py está dentro<br />
                4º python manage.py runserver</p>
                <div className="tech-stack">
                  <span>SQLite</span>
                  <span>HTML5</span>
                  <span>Bootstrap 5</span>
                  <span>Python</span>
                </div>
                <div className="project-links">
                  <a href="https://github.com/snipe02/django-cadastro" className="cta-button" target="_blank" rel="noopener noreferrer">Ver projeto</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <h2 className="section-title">Contato</h2>
        <div className="contact-container">
          <div className="contact-info">
            <h3>Vamos conversar?</h3>
            <p>Estou sempre aberto a novas oportunidades, colaborações e projetos interessantes. Entre em contato comigo através do formulário ou pelas redes sociais.</p>
            <div className="contact-social">
              
            </div>
          </div>
          <div className="contact-form">
            <form onSubmit={handleWhatsAppSubmit}>
              <div className="form-group">
                <input type="text" id="name" placeholder="Seu Nome" required />
              </div>
              <div className="form-group">
                <input type="email" id="email" placeholder="Seu Email" required />
              </div>
              <div className="form-group">
                <textarea id="message" placeholder="Sua Mensagem" required rows="5"></textarea>
              </div>
              <button type="submit" className="cta-button">Enviar via WhatsApp</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-info">
            <h3>Lucas Henrique</h3>
            <p>Desenvolvedor Full Stack</p>
          </div>
          <div className="social-links">
            <a href="https://github.com/snipe02?tab=repositories" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/lucas-lucashenrique-800666256/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://www.instagram.com/lucas_henriquemestre/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://web.whatsapp.com/" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <i className="fab fa-whatsapp"></i>
            </a>
          </div>
          <p>&copy; 2020 Lucas Henrique. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}

export default App;