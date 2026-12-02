import react19Img from "../assets/react19.png";
import evChargingImg from "../assets/evcharg.png";
import javaCourseImg from "../assets/java.png";
import pythonCourseImg from "../assets/python.png";
import cartSystemImg from "../assets/cartsystem.png";
import minooStudioImg from "../assets/minoostudio.png";
import geminiImg from "../assets/gemini-project.png";
import sharTripImg from "../assets/shartrip-concept.png";
import crudImg from "../assets/add.png";
import employeeImg from "../assets/crud.png";
import travelImg from "../assets/travel.png";
import wpImg from "../assets/1.png";
import bankImg from "../assets/bnk.png";
import rnImg from "../assets/vesko.png";
import flightImg from "../assets/flightgame.jpeg";
import barbershop from "../assets/barbershop.jpeg";
import aiRouterImg from "../assets/AI.png";
import luxurywebImg from "../assets/luxuryweb.png";
import helpCimage from "../assets/helpC.png";
import lastflight from "../assets/lastflight.png";
import petImg from "../assets/petv.png";
import currencyImg from "../assets/4.png";
import junitImg from "../assets/junit.png";
import jcurrencyImg from "../assets/currency.png";
import lambdaImg from "../assets/t1.png";
import tddImg from "../assets/ttd2.png";
import helpDeskImg from "../assets/full.png";
import coverageImg from "../assets/Coverage_report.png";
import javaMapCityImg from "../assets/java-map-city.png";
import javaMapWildernessImg from "../assets/java-map-wilderness.png";
import kemiraVisibilityImg from "../assets/kemira-ai-visibility.png";
import kemiraSeoGeoImg from "../assets/kemira-seo-geo.png";
import kemiraCommunicationsImg from "../assets/kemira-communications.png";
import temperatureConverterImg from "../assets/temperature-converter.png";
import temperaturePipelineImg from "../assets/temperature-converter-pipeline.png";
import courseBridgeImg from "../assets/coursebridge-ai-results.png";
import courseBridgeLandingImg from "../assets/coursebridge-ai-landing.png";
import courseBridgeWizardImg from "../assets/coursebridge-ai-wizard.png";
import courseBridgeGradingImg from "../assets/coursebridge-ai-grading.png";
import courseBridgeHistoryImg from "../assets/coursebridge-ai-history.png";
import cancerRiskImg from "../assets/cancer-risk-calculator.png";
import cancerRiskDockerImg from "../assets/cancer-risk-calculator-docker.png";
import mediatorChatImg from "../assets/mediator-chat-app.png";
import bridgeMessagingImg from "../assets/bridge-pattern-messaging.png";
import bridgeMessagingPushImg from "../assets/bridge-pattern-messaging-push.png";
import computerBuilderImg from "../assets/computer-builder.png";
import mementoImg from "../assets/memento-pattern-project.png";
import calendarAdapterImg from "../assets/calendar-adapter.png";
import customizablePrinterConceptImg from "../assets/customizable-printer-concept.svg";
import algorithmPerformanceConceptImg from "../assets/algorithm-performance-concept.svg";
import gameFrameworkConceptImg from "../assets/game-framework-concept.svg";
import geminiLlmConceptImg from "../assets/gemini-llm-concept.svg";

const projectRecords = [
  {
    projectTitle: "CourseBridge AI",
    group: "python",
    category: [
      "react",
      "typescript",
      "python",
      "flask",
      "pydantic",
      "gemini ai",
      "mongodb",
      "docker",
    ],
    imgPaths: [
      courseBridgeLandingImg,
      courseBridgeWizardImg,
      courseBridgeImg,
      courseBridgeGradingImg,
      courseBridgeHistoryImg,
    ],
    imageAlts: [
      "CourseBridge AI editorial landing page in a local development capture",
      "Course audit wizard review screen in a local development capture",
      "CourseBridge AI results dashboard in a local development capture",
      "Grading criteria analysis results in a local development capture",
      "Audit history dashboard from local development; history is disabled by default in the public demo",
    ],
    subtitle:
      "Curriculum review prototype with workload calculations and evidence-grounded AI",
    description:
      "A curriculum review prototype combining deterministic ECTS workload calculations with optional Gemini-assisted analysis of learning outcomes, materials, and assessment criteria. Structured findings are validated and retained only when their quoted evidence appears in the named source. It is decision support for educator review, not an authoritative assessment.",
    githubLink: "https://github.com/Minoo-YH/coursebridge-ai",
    demoLink: "https://coursebridge-ai.onrender.com",
    documentationLink:
      "https://github.com/Minoo-YH/coursebridge-ai/blob/main/README.md",
    evidenceLink: "https://github.com/Minoo-YH/coursebridge-ai/tree/main/tests",
  },

  {
    projectTitle: "Cancer Risk Calculator",
    group: "python",
    category: [
      "react",
      "javascript",
      "vite",
      "python",
      "flask",
      "rest api",
      "postgresql",
      "docker",
      "docker compose",
    ],
    imgPaths: [cancerRiskImg, cancerRiskDockerImg],
    imageAlts: [
      "Educational calculator interface displaying a fictional demonstration score",
      "Cancer Risk Calculator running in the local Docker environment",
    ],
    subtitle:
      "Full-stack educational demo with fictional scoring and API-backed persistence",
    description:
      "A React and Flask application that accepts example age, smoking-status, and family-history inputs, returns a fictional educational score, and stores the calculation in PostgreSQL. Docker Compose coordinates the application services. The score is not a clinical risk estimate, diagnosis, or medical advice.",
    githubLink: "https://github.com/Minoo-YH/cancer-risk-calculator",
    demoLink: "https://cancer-risk-calculator.vercel.app/",
    documentationLink:
      "https://github.com/Minoo-YH/cancer-risk-calculator/blob/main/README.md",
  },

  {
    projectTitle: "Kemira AI Visibility Agent",
    group: "python",
    category: ["n8n", "javascript", "gemini ai", "automation"],
    imgPaths: [
      kemiraVisibilityImg,
      kemiraSeoGeoImg,
      kemiraCommunicationsImg,
    ],
    imageAlt: "n8n workflow for the Kemira AI Visibility Agent",
    imageAlts: [
      "n8n workflow for the Kemira AI Visibility Agent",
      "n8n workflow for the low-cost SEO and GEO optimizer",
      "n8n workflow monitoring communications and news changes",
    ],
    subtitle: "Independent AI automation prototype",
    description:
      "An independent AI automation prototype for website analysis, SEO/GEO checks, communications and news monitoring, and duplicate detection using n8n Data Tables. This is not an official Kemira project; no SEO ranking improvements are claimed.",
    githubLink: "https://github.com/Minoo-YH/kemira-ai-visibility-agent",
    documentationLink:
      "https://github.com/Minoo-YH/kemira-ai-visibility-agent/blob/main/Kemira-GEO-Case-Study.md",
    evidenceLink:
      "https://github.com/Minoo-YH/kemira-ai-visibility-agent/tree/main/AI-Test-Evidence",
  },

  {
    projectTitle: "Java Map Generator",
    group: "java",
    category: ["java", "factory method", "design patterns"],
    imgPaths: [javaMapCityImg, javaMapWildernessImg],
    imageAlt: "Generated city map output from the Java Map Generator",
    imageAlts: [
      "Generated city map with road, forest, and building tiles",
      "Generated wilderness map with swamp, water, and forest tiles",
    ],
    subtitle: "Random RPG map generator using the Factory Method pattern",
    description:
      "A Java project that generates random RPG maps using the Factory Method design pattern. It creates city maps with road, forest, and building tiles, and wilderness maps with swamp, water, and forest tiles.",
    githubLink: "https://github.com/Minoo-YH/Java-map-generator",
  },

  {
    projectTitle: "Customizable Printer — Decorator Pattern",
    group: "java",
    category: ["java", "maven", "decorator pattern", "design patterns"],
    imgPaths: [customizablePrinterConceptImg],
    imageAlt:
      "Conceptual illustration of the Decorator pattern printer pipeline, not an application screenshot",
    subtitle: "Composable console printer with message decorators",
    description:
      "A Java project for practicing the Decorator pattern. A basic console printer can be wrapped with decorators that transform messages into XML or encode them before printing.",
    githubLink:
      "https://github.com/Minoo-YH/customizable-printer-decorator",
  },

  {
    projectTitle: "Mediator Chat App",
    group: "java",
    category: ["java", "javafx", "maven", "mediator pattern", "design patterns"],
    imgPaths: [mediatorChatImg],
    imageAlt: "JavaFX chat application showing its separate user chat windows",
    subtitle: "JavaFX multi-window chat illustrating the Mediator pattern",
    description:
      "A local JavaFX chat application with separate windows for three users. A ChatRoom mediator manages recipient selection and message delivery, so clients communicate through the mediator rather than directly. The Maven project separates UI controllers from the messaging logic and runs without network connections.",
    githubLink: "https://github.com/Minoo-YH/MediatorChatApp",
    documentationLink:
      "https://github.com/Minoo-YH/MediatorChatApp/blob/main/README.md",
  },

  {
    projectTitle: "Bridge Pattern Messaging",
    group: "java",
    category: ["java", "bridge pattern", "design patterns", "oop"],
    imgPaths: [bridgeMessagingImg, bridgeMessagingPushImg],
    imageAlt: "Console output from the Java Bridge-pattern messaging example",
    imageAlts: [
      "Console output from the original Java messaging implementations",
      "Console output demonstrating the added push-notification implementation",
    ],
    subtitle: "Java messaging example extending the Bridge pattern",
    description:
      "A Java messaging example separates message types from delivery implementations using the Bridge pattern. Personal and business messages work with email, SMS, and instant messaging; a push-notification implementation adds another delivery method without changing the message classes. The README documents manual compilation and run checks.",
    githubLink: "https://github.com/Minoo-YH/bridge-pattern-messaging",
    documentationLink:
      "https://github.com/Minoo-YH/bridge-pattern-messaging/blob/main/README.md",
  },

  {
    projectTitle: "Algorithm Performance Comparison",
    group: "java",
    category: ["java", "strategy pattern", "sorting algorithms"],
    imgPaths: [algorithmPerformanceConceptImg],
    imageAlt:
      "Conceptual diagram of interchangeable sorting strategies, with no benchmark results shown",
    subtitle: "Comparison of sorting strategies in Java",
    description:
      "A Java project comparing Bubble Sort, Insertion Sort, and Quick Sort through a shared sorting strategy interface. It measures execution time with System.nanoTime() on sample arrays and verifies that the results are sorted.",
    githubLink:
      "https://github.com/Minoo-YH/algorithm-performance-comparison",
  },

  {
    projectTitle: "Game Framework — Template Method",
    group: "java",
    category: ["java", "template method", "design patterns"],
    imgPaths: [gameFrameworkConceptImg],
    imageAlt:
      "Conceptual illustration of the Template Method dice-game loop, not a running game screenshot",
    subtitle: "Dice game demonstrating the Template Method pattern",
    description:
      "A Java dice game demonstrating the Template Method design pattern. The Game class defines the game structure and DiceGame implements the rules; players take turns rolling, and the first player to reach 20 points wins.",
    githubLink: "https://github.com/Minoo-YH/game-framework-template-method",
  },

  {
    projectTitle: "Computer Builder",
    group: "java",
    category: ["java", "builder pattern", "design patterns", "oop"],
    imgPaths: [computerBuilderImg],
    imageAlt: "Java console output showing gaming and office computer configurations",
    subtitle: "Java computer configuration builder using the Builder pattern",
    description:
      "A Java Builder-pattern example that constructs gaming and office computer configurations. A shared builder interface and dedicated concrete builders set the components, while a director coordinates the construction steps.",
    githubLink: "https://github.com/Minoo-YH/ComputerBuilder",
    documentationLink:
      "https://github.com/Minoo-YH/ComputerBuilder/blob/main/README.md",
  },

  {
    projectTitle: "Memento Pattern Project",
    group: "java",
    category: ["java", "javafx", "maven", "memento pattern", "design patterns"],
    imgPaths: [mementoImg],
    imageAlt: "JavaFX interface for the Memento pattern history application",
    subtitle: "JavaFX state history with undo, redo, and restoration",
    description:
      "A JavaFX Memento-pattern assignment that extends a GUI state example with redo support, a timestamped history window, and restoration of a selected saved state. Undo remains available through Ctrl+Z, with redo on Ctrl+Y.",
    githubLink: "https://github.com/Minoo-YH/momento",
    documentationLink:
      "https://github.com/Minoo-YH/momento/blob/main/README.md",
  },

  {
    projectTitle: "Calendar Adapter",
    group: "java",
    category: ["java", "adapter pattern", "design patterns"],
    imgPaths: [calendarAdapterImg],
    imageAlt: "Calendar Adapter console output showing a date advanced by ten days",
    subtitle: "Java adapter for date operations backed by Calendar",
    description:
      "A small Java Adapter-pattern example that exposes date-setting, date-reading, and day-advancement operations through a NewDateInterface. CalendarToNewDateAdapter delegates those operations to java.util.Calendar, and the main program demonstrates advancing a date across a month boundary.",
    githubLink: "https://github.com/Minoo-YH/CalendarAdapter",
    documentationLink:
      "https://github.com/Minoo-YH/CalendarAdapter/blob/main/README.md",
  },

  {
    projectTitle: "Gemini LLM — Text Generation & Dynamic Prompts",
    group: "python",
    category: [
      "gemini",
      "llm",
      "ai",
      "node.js",
      "express",
      "rest api",
      "postman",
    ],
    imgPaths: [geminiImg, geminiLlmConceptImg],
    imageAlt:
      "Existing portfolio illustration for Gemini text generation and dynamic prompts",
    imageAlts: [
      "Existing portfolio illustration for Gemini text generation and dynamic prompts",
      "Conceptual illustration of the Gemini API request flow, not a live API response",
    ],
    subtitle:
      "Google Gemini LLM integration with static and dynamic prompt generation",
    description:
      "An AI and LLM project focused on integrating Google Gemini into a backend application. The project demonstrates text generation with static and dynamic prompts, structured responses, REST API endpoints, input validation, error handling, and testing with Postman.",
    githubLink: "https://github.com/Minoo-YH/Gemini",
    architecture: [
      { component: "Backend/API", details: "Node.js and Express REST API" },
      { component: "AI integration", details: "Google Gemini" },
    ],
    engineeringEvidence: [
      {
        area: "Input and errors",
        details: "Input validation and error handling",
      },
      { area: "API testing", details: "Postman testing" },
    ],
  },

  /* ===========================================================
     FEATURED PROJECTS
  =========================================================== */

  {
    projectTitle: "APUA — Help & Support Mobile App",
    group: "featured",
    category: ["react native", "typescript", "expo", "mobile", "ui/ux"],
    imgPaths: [],
    subtitle:
      "A mobile help platform built with React Native, TypeScript and Expo",
    description:
      "APUA is a mobile help and support platform I originated. I contribute to its mobile frontend and UI/UX with React Native, TypeScript, and Expo while working on product direction and business development with a three-person team. The MVP is in development.",
    githubLink: "https://github.com/ProjectHelpConnect",
  },

  {
    projectTitle: "HelpDesk Ticket System API",
    group: "featured",
    category: [
      "asp.net core",
      "c#",
      "ef core",
      "sql server",
      "jwt",
      "bcrypt",
      "docker",
      "swagger",
      "gemini ai",
    ],
    imgPaths: [helpDeskImg],
    subtitle:
      "Secure HelpDesk REST API with authentication and role-based authorization",
    description:
      "A HelpDesk REST API built with ASP.NET Core 8, C#, and SQL Server. It supports account authentication, ticket management, Swagger documentation, and Gemini AI analysis that suggests ticket categories, priorities, and responses.",
    githubLink: "https://github.com/Minoo-YH/HelpDeskTicketSystem",
  },

  {
    projectTitle: "Full-Stack Travel Website",
    group: "featured",
    category: ["react", "node", "express", "mongodb", "stripe"],
    imgPaths: [travelImg],
    subtitle: "Group project — Travel website",
    description:
      "A full-stack travel agency platform developed as a university group project using React, Node.js, Express, and MongoDB. It supports hotel search, reservations, user profiles, Stripe payments, and admin content management. The project README identifies my contributions as payment features, security, and styling.",
    githubLink: "https://github.com/oliviaskye/travel-site",
    demoLink: "https://travel-site-fkus.onrender.com/",
  },

  {
    projectTitle: "Help Connect",
    group: "featured",
    category: ["react", "tailwind", "frontend", "figma", "ui/ux"],
    imgPaths: [helpCimage],
    subtitle: "Community help & support platform",
    description:
      "A university project developed at Metropolia University of Applied Sciences. I created the original project idea, designed the UI/UX prototype in Figma, and developed the frontend using React and Tailwind CSS.",
    githubLink: null,
    demoLink: null,
    organizationLink: "https://github.com/ProjectHelpConnect",
    figmaLink:
      "https://www.figma.com/make/qMKm053W5kn1JNJOwQ51h0/Help-App?t=hXBCaRWimu2RI1rC-1",
  },

  {
    projectTitle: "Teacher's Gradebook & Report Card System",
    group: "featured",
    category: [
      "team project",
      "ui/ux",
      "figma",
      "gradebook",
      "education",
      "in progress",
    ],
    imgPaths: [cartSystemImg],
    subtitle: "Team project — Grade management and report card system",
    description:
      "An ongoing team project for building a Teacher's Gradebook and Report Card System. The system is designed to help teachers manage student grades and generate report cards. The project is currently under active development, with the UI/UX design available as a live Figma prototype.",
    githubLink: "https://github.com/Marakusa/Teacher-s-Gradebook-and-Report-Card-System",
    figmaLink:
      "https://www.figma.com/make/gPlhZATNbB8Zn8HscQfPc4/Gradebook-and-Report-Card-System?code-node-id=0-6&p=f&t=ihnBsnRfhWHZj0Mw-0&fullscreen=1",
  },

  /* ===========================================================
     PROFESSIONAL EXPERIENCE
  =========================================================== */

  {
    projectTitle: "CoReorient OY Website",
    group: "experience",
    category: ["wordpress", "php", "seo", "cybersecurity"],
    imgPaths: [wpImg],
    subtitle: "Website renewal, security improvements and SEO",
    description:
      "During my first internship at CoReorient OY, I worked as a web developer and renewed their existing WordPress website. I improved website security, resolved spam-related issues, enhanced SEO, and also developed a PHP website from scratch. Final internship evaluation: 5/5.",
    githubLink: "https://github.com/Minoo-YH/Coreorient-website",
  },

  {
    projectTitle: "Vesko Mobile App Internship",
    group: "experience",
    category: ["react native", "expo", "typescript"],
    imgPaths: [rnImg],
    subtitle: "React Native frontend mobile development",
    description:
      "During my second internship, I worked as a React Native frontend developer. I implemented a notification feature inspired by modern social applications and contributed to UI design and color improvements. Final internship evaluation: 5/5.",
    githubLink: null,
    isPrivate: true,
  },

  /* ===========================================================
     WEB DEVELOPMENT
  =========================================================== */

  {
    projectTitle: "CRUD Full-Stack Application",
    group: "web",
    category: ["react", "node", "express", "vite"],
    imgPaths: [crudImg],
    subtitle: "React + Node CRUD app with GitHub Pages deployment",
    description:
      "A full-stack CRUD application built with React, Node.js, and Express. Users can add, edit, and manage products along with supplier information. The project demonstrates REST API integration, state management, and deployment using GitHub Pages.",
    githubLink: "https://github.com/Minoo-YH/Crud",
    demoLink: "https://minoo-yh.github.io/Crud/",
  },

  {
    projectTitle: "Metropolia Web Development Course",
    group: "web",
    category: ["react", "node", "express", "mongodb"],
    imgPaths: [],
    subtitle: "Full-stack web development course",
    description:
      "University coursework covering modern full-stack web development concepts and technologies through practical assignments.",
    githubLink: "https://github.com/Minoo-YH/Metropolia-W-D-C-Tasks",
  },

  {
    projectTitle: "Metropolia JavaScript Course — Practical Tasks",
    group: "web",
    category: [
      "javascript",
      "html",
      "web development",
      "frontend",
      "university",
    ],
    imgPaths: [],
    subtitle:
      "Practical JavaScript programming tasks from Metropolia University",
    description:
      "A collection of practical JavaScript course exercises completed at Metropolia University of Applied Sciences. The repository demonstrates hands-on practice with JavaScript and HTML through course assignments focused on building a strong foundation in frontend web development.",
    githubLink: "https://github.com/Minoo-YH/Metropolia-javaScript1",
  },

  {
    projectTitle: "Employee Management",
    group: "web",
    category: ["react"],
    imgPaths: [employeeImg],
    subtitle: "Web application for managing employee data",
    description:
      "A university project focused on building a React application for managing and displaying employee data.",
    githubLink: "https://github.com/Abdullah22-22/crud",
  },

  {
    projectTitle: "Bank Management System",
    group: "web",
    category: [],
    imgPaths: [bankImg],
    subtitle: "Bank management system",
    description:
      "A university project focused on implementing core bank management functionality. Its implementation language could not be verified because the linked repository was unavailable during the audit.",
    githubLink: "https://github.com/Minoo-YH/BankManagmentSystem-C-",
  },

  {
    projectTitle: "Barbershop Website",
    group: "web",
    category: ["react", "tailwind"],
    imgPaths: [barbershop],
    subtitle: "Responsive landing website",
    description:
      "A modern barbershop website built with React and Tailwind CSS, featuring a clean responsive layout and reusable component-based architecture.",
    githubLink: "https://github.com/IraQ-N/barber-shop",
  },

  {
    projectTitle: "React 19 Workshop — Next.js App Router",
    group: "web",
    category: [
      "react",
      "react 19",
      "next.js",
      "typescript",
      "prisma",
      "sqlite",
      "workshop",
    ],
    imgPaths: [react19Img],
    subtitle: "React 19 Server Components with the Next.js App Router",
    description:
      "A Next.js App Router workshop project exploring React 19 Server Components. The repository also documents TypeScript, Prisma, and SQLite setup.",
    githubLink: "https://github.com/Minoo-YH/React-19-workshop",
    isWorkshop: true,
  },

  {
    projectTitle: "LuxeScents Perfume Store",
    group: "web",
    category: ["html", "css", "frontend"],
    imgPaths: [luxurywebImg],
    subtitle: "Modern responsive perfume landing page",
    description:
      "A perfume store landing page built with HTML and CSS. The repository language data lists HTML and CSS; the linked deployment currently displays generic placeholder copy.",
    githubLink: "https://github.com/Minoo-YH/luxescents-perfume-site",
    demoLink: "https://minoo-yh.github.io/luxescents-perfume-site/",
  },

  /* ===========================================================
     AI / PYTHON
  =========================================================== */

  {
    projectTitle: "Metropolia AI Service Router",
    group: "python",
    category: ["flask", "python", "ai-concept"],
    imgPaths: [aiRouterImg],
    subtitle: "AI-style assistant concept for Metropolia students",
    description:
      "A Flask web application that simulates an AI assistant for helping Metropolia students find the correct university service. The application analyzes free-text questions, identifies intent, recommends services and useful links, and generates example emails.",
    githubLink: "https://github.com/Minoo-YH/metropolia-ai-service-router",
    demoLink: "https://minoo-yh.github.io/metropolia-ai-service-router/",
  },

  {
    projectTitle: "Python Programming",
    group: "python",
    category: ["python"],
    imgPaths: [pythonCourseImg],
    subtitle: "Python course with multiple programming projects",
    description:
      "Metropolia University coursework covering Python programming concepts through practical exercises and projects.",
    githubLink: "https://github.com/Minoo-YH/PythonOhjeimisto2",
  },

  {
    projectTitle: "Flight Game — Python Flight Booking Simulation",
    group: "python",
    category: ["python", "mysql", "cli"],
    imgPaths: [flightImg],
    subtitle: "Group project — Console application",
    description:
      "A Python-based flight simulation where users can travel between destinations, track total distance, and unlock membership tiers including Silver, Gold, and Diamond. The application includes database-backed queries and user-related functionality.",
    githubLink:
      "https://github.com/Minoo-YH/Metropoli-ohjelmointi1-python-project-.git",
  },

  {
    projectTitle: "Last Flight — Python Flight Game Simulation",
    group: "python",
    category: ["python", "mysql", "ui/ux", "figma"],
    imgPaths: [lastflight],
    subtitle: "University project — UI/UX and frontend contribution",
    description:
      "A university group project focused on building a flight game simulation using Python and MySQL. I was responsible for designing the full UI/UX in Figma and implementing the frontend. Players travel between destinations, track distance, and unlock Silver, Gold, and Diamond membership levels.",
    githubLink: "https://github.com/Basharski/Ohjelmisto-2_Projekti",
    figmaLink:
      "https://www.figma.com/make/7SxDNBC0Jch0x6F1WOdugf/last-flight-prototype?t=JdOdb190KCtCgLW0-20&fullscreen=1",
  },

  /* ===========================================================
     JAVA
  =========================================================== */

  {
    projectTitle: "Metropolia Java Courses",
    group: "java",
    category: ["java", "javafx", "intellij"],
    imgPaths: [javaCourseImg],
    subtitle: "University Java coursework",
    description:
      "A collection of Metropolia University Java coursework covering Java fundamentals, object-oriented programming, JavaFX, development tools, and practical programming exercises.",
    githubLink: "https://github.com/Minoo-YH/java-course",
  },

  {
    projectTitle: "Java OOP Team Project",
    group: "java",
    category: ["java", "oop", "team project"],
    imgPaths: [],
    subtitle: "University team project — Java object-oriented programming",
    description:
      "A Java object-oriented programming team project listed in the supplied project checklist. The repository URL was unavailable during the audit, so implementation details could not be verified.",
    githubLink: "https://github.com/Marakusa/java-oop-project",
  },

  {
    projectTitle: "ASCII UI — Abstract Factory",
    group: "java",
    category: [
      "java",
      "design patterns",
      "abstract factory",
      "oop",
      "ascii ui",
    ],
    imgPaths: [],
    subtitle: "Java implementation of the Abstract Factory design pattern",
    description:
      "A Java project created to practice the Abstract Factory design pattern. The application generates ASCII-based UI elements including buttons, text fields, and checkboxes using two different UI styles. It demonstrates factory-based object creation, shared UI abstractions, object-oriented programming, and switching between UI families without changing the client code.",
    githubLink: "https://github.com/Minoo-YH/ascii-ui-abstract-factory",
  },
  {
    projectTitle: "JaCoCo — Temperature Converter Testing & DevOps",
    group: "java",
    category: [
      "java",
      "javafx",
      "junit5",
      "jacoco",
      "maven",
      "jenkins",
      "docker",
      "kubernetes",
      "minikube",
      "sqlite",
      "testing",
    ],
    imgPaths: [coverageImg, temperatureConverterImg, temperaturePipelineImg],
    imageAlt: "JaCoCo coverage report from the Temperature Converter Jenkins job",
    imageAlts: [
      "JaCoCo coverage report from the Temperature Converter Jenkins job",
      "JavaFX Temperature Converter application running with its conversion interface",
      "Jenkins pipeline for building, testing, collecting coverage, and Docker tasks",
    ],
    subtitle:
      "Java application with testing, code coverage, CI/CD, Docker, and local Kubernetes deployment",
    description:
      "A university Java testing assignment that grew from a temperature converter into a JavaFX application with SQLite persistence. The repository documents JUnit 5, JaCoCo coverage, Jenkins CI/CD, Docker, and a local Kubernetes deployment tested with Minikube.",
    githubLink: "https://github.com/Minoo-YH/JaCoC0",
    architecture: [
      { component: "Application", details: "JavaFX desktop application" },
      { component: "Persistence", details: "SQLite" },
    ],
    engineeringEvidence: [
      { area: "Unit testing", details: "JUnit 5" },
      { area: "Coverage", details: "JaCoCo coverage reporting" },
      { area: "CI/CD", details: "Jenkins pipeline" },
      { area: "Containerization", details: "Docker" },
      {
        area: "Local deployment",
        details: "Kubernetes deployment tested with Minikube",
      },
    ],
  },

  {
    projectTitle: "Organization Structure — Composite Pattern",
    group: "java",
    category: ["java", "design patterns", "composite pattern", "oop", "xml"],
    imgPaths: [],
    subtitle: "Java implementation of the Composite design pattern",
    description:
      "A Java project created to practice the Composite design pattern by modeling an organization with departments and employees. Departments can contain employees and nested departments, while employees act as leaf components. The application supports adding and removing components, calculating the organization's total salary, and printing the organization structure in XML format.",
    githubLink: "https://github.com/Minoo-YH/organization-composite",
  },

  {
    projectTitle: "JUnit Testing & Maven Setup",
    group: "java",
    category: ["java", "junit5", "maven", "testing"],
    imgPaths: [junitImg],
    subtitle: "Java unit testing project with Maven and JUnit 5",
    description:
      "A university Java project focused on software testing, JUnit 5, Maven project structure, and clean development workflow. The project demonstrates automated unit testing, Git branching, and professional documentation practices.",
    githubLink: "https://github.com/Minoo-YH/java-course/tree/junit-testing-assignment",
  },

  {
    projectTitle: "EV Charging Station Simulation",
    group: "java",
    category: ["java", "javafx", "oop"],
    imgPaths: [evChargingImg],
    subtitle: "University Java simulation project",
    description:
      "A university Java group project focused on object-oriented programming and the simulation of an EV charging station system.",
    githubLink: null,
  },

  {
    projectTitle: "JPA Currency Converter",
    group: "java",
    category: ["java", "javafx", "hibernate", "jpa", "mariadb"],
    imgPaths: [],
    subtitle: "Desktop currency manager with JavaFX and Hibernate ORM",
    description:
      "A desktop currency converter and management application built with JavaFX, Hibernate ORM, JPA, and MariaDB. The project demonstrates DAO architecture, object-relational mapping, database transactions, persistence handling, and multi-window JavaFX development.",
    githubLink: "https://github.com/Minoo-YH/java-course/tree/feature/jpa-currency-converter",
  },

  {
    projectTitle: "🐾 Virtual Pet (JavaFX)",
    group: "java",
    category: ["java", "javafx", "mvc", "animation"],
    imgPaths: [petImg],
    subtitle: "Interactive JavaFX virtual pet simulation",
    description:
      "An interactive JavaFX application where a virtual pet follows the user's mouse cursor on a canvas. The project uses MVC architecture, JavaFX Canvas, AnimationTimer, mouse events, dynamic movement speed, and bounce animations.",
    githubLink: "https://github.com/Minoo-YH/java-course/tree/feature/virtual-pet",
  },

  {
    projectTitle: "Simple Dictionary (JavaFX)",
    group: "java",
    category: ["java", "javafx", "mvc", "maven"],
    imgPaths: [],
    subtitle: "Desktop dictionary application with JavaFX",
    description:
      "A desktop dictionary application built with JavaFX and Maven. Users can search for words and meanings and add new dictionary entries. The project demonstrates JavaFX UI development, MVC architecture, and Maven project structure.",
    githubLink: "https://github.com/Minoo-YH/java-course/tree/dictionary-project",
  },

  {
    projectTitle: "Currency Converter (JavaFX + MariaDB)",
    group: "java",
    category: ["java", "javafx", "jdbc", "mariadb", "mvc"],
    imgPaths: [jcurrencyImg],
    subtitle: "Desktop currency converter with database integration",
    description:
      "A JavaFX currency converter that retrieves exchange rates from a MariaDB database using JDBC. The application supports multiple currencies and demonstrates MVC and DAO architecture, database connectivity, and error handling.",
    githubLink: "https://github.com/Minoo-YH/java-course/tree/feature/jdbc-integration",
  },

  {
    projectTitle: "Currency Converter JPA",
    group: "java",
    category: ["java", "javafx", "hibernate", "jpa", "mariadb"],
    imgPaths: [currencyImg],
    subtitle: "Desktop currency converter with Hibernate ORM",
    description:
      "A JavaFX currency converter built with Hibernate ORM, JPA, and MariaDB. The project demonstrates entity relationships, DAO architecture, object-relational mapping, schema generation, transaction persistence, and relational database integration.",
    githubLink: "https://github.com/Minoo-YH/java-course/tree/feature/jpa-currency-converter",
  },

  {
    projectTitle: "Lambda Exercises in Java",
    group: "java",
    category: ["java", "lambda", "functional-programming", "maven"],
    imgPaths: [lambdaImg],
    subtitle: "Java lambda expressions and collection operations",
    description:
      "A practical Java project focused on Lambda Expressions, functional interfaces, and collection manipulation. It includes sorting, filtering, Comparator usage, replaceAll(), removeIf(), and functional-style programming using Java lambdas.",
    githubLink: "https://github.com/Minoo-YH/java-course/tree/feature/lambda-assignment",
  },

  {
    projectTitle: "Test-Driven Development (TDD) in Java",
    group: "java",
    category: ["java", "junit5", "testing", "maven", "tdd"],
    imgPaths: [tddImg],
    subtitle: "JUnit 5 and Maven testing project",
    description:
      "A university Java project focused on Test-Driven Development using JUnit 5 and Maven. The project includes a Palindrome Checker and Shopping Cart system developed using a test-first workflow, automated testing, refactoring, assertions, and clean code practices.",
    githubLink: "https://github.com/Minoo-YH/java-course/tree/feature/tdd-assignment",
  },

  {
    projectTitle: "Minoo Studio",
    group: "web",
    category: ["react", "vite", "frontend"],
    imgPaths: [minooStudioImg],
    subtitle: "Freelance web development services website",
    description:
      "Independently developed and deployed a website to present freelance web development services and establish an online presence for potential clients.",
    githubLink: "https://github.com/Minoo-YH/minoo-studio",
    demoLink: "https://minoo-studio.vercel.app/",
  },

  {
    projectTitle: "Swap Cabinet Search",
    group: "web",
    category: ["react", "css", "frontend"],
    imgPaths: [],
    subtitle: "University team project",
    description:
      "A university team project for searching swap cabinets. Contributions included React components, UI development, responsive CSS, search and filtering, bug fixing, refactoring, testing, and deployment.",
    githubLink: "https://github.com/pavlo1377/swap-cabinet-search",
  },

  {
    projectTitle: "SharTrip — Hackathon Frontend Project",
    group: "web",
    category: ["hackathon", "frontend", "team project", "ui/ux"],
    imgPaths: [sharTripImg],
    imageAlt: "Concept illustration for the SharTrip hackathon project, not a real application screenshot",
    subtitle: "Hackathon team project — Frontend contribution",
    description:
      "SharTrip was developed as a hackathon team project associated with Netlight and Tieto. I worked as a member of the frontend team. The portfolio illustration is conceptual and is not a screenshot of the application.",
    githubLink: null,
  },

  {
    projectTitle: "Customer Feedback Handler",
    group: "java",
    category: ["java", "chain of responsibility", "design patterns"],
    imgPaths: [],
    subtitle: "Customer message routing with the Chain of Responsibility pattern",
    description:
      "A Java program that routes customer feedback through a chain of handlers. It handles compensation claims, contact requests, development suggestions, and general feedback; each message includes a type, content, and sender email.",
    githubLink: "https://github.com/Minoo-YH/customer-feedback-handler",
  },

];

export const projectCategories = [
  {
    slug: "full-stack-backend",
    title: "Full-Stack & Backend Development",
    description:
      "Web applications and APIs that connect user interfaces, server logic, and data.",
  },
  {
    slug: "frontend-ui-ux",
    title: "Frontend & UI/UX Development",
    description:
      "Responsive interfaces, user experiences, prototypes, and frontend coursework.",
  },
  {
    slug: "mobile-development",
    title: "Mobile Development",
    description:
      "Mobile applications built with modern cross-platform development tools.",
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    description:
      "AI-assisted services, language-model integrations, and automation concepts.",
  },
  {
    slug: "devops-testing",
    title: "DevOps & Software Testing",
    description:
      "Testing, code coverage, and build automation projects and coursework.",
  },
  {
    slug: "java-software-engineering",
    title: "Java & Software Engineering",
    description:
      "Programming coursework and software projects covering object-oriented design and desktop applications.",
  },
  {
    slug: "professional-work",
    title: "Professional & Internship Projects",
    description:
      "Selected work and contributions from professional internship experience.",
  },
];

const projectMetadata = {
  "APUA — Help & Support Mobile App": {
    slug: "apua-help-support-mobile-app",
    category: "mobile-development",
    githubLinkLabel: "Project organization",
    technologies: ["React Native", "TypeScript", "Expo"],
    type: "Startup / team project",
    role: "Founder, CEO & Mobile Developer",
    responsibilities:
      "Originated the idea and contribute to mobile frontend development and UI/UX using React Native, TypeScript, and Expo. I also work on business development and product direction with a three-person team; the MVP is in development.",
    caseStudy: {
      heading: "Project evolution",
      paragraphs: [
        "The idea began as HelpConnect, a university full-stack web project that received the highest grade that term. I later continued developing it as a mobile product, formed a three-person team, and took on the Founder, CEO, and Developer roles. The mobile MVP is in development.",
      ],
    },
    features: [
      "Mobile help and support platform",
      "Mobile frontend and UI/UX contributions",
      "MVP in development",
    ],
  },
  "HelpDesk Ticket System API": {
    slug: "helpdesk-ticket-system-api",
    category: "full-stack-backend",
    technologies: [
      "ASP.NET Core 8",
      "C#",
      "Entity Framework Core",
      "SQL Server",
      "JWT",
      "BCrypt",
      "Docker",
      "Swagger",
      "Gemini AI",
    ],
    type: "Independent project",
    role: "Independent Developer",
    responsibilities:
      "Built an ASP.NET Core Web API with authentication, ticket management, Swagger documentation, and Gemini AI-assisted ticket analysis.",
    architecture: [
      { component: "API", details: "ASP.NET Core 8 Web API" },
      {
        component: "Data",
        details: "Entity Framework Core with SQL Server",
      },
      {
        component: "Authentication",
        details: "JWT authentication and BCrypt",
      },
      { component: "AI integration", details: "Gemini AI ticket analysis" },
      { component: "API documentation", details: "Swagger" },
      { component: "Container support", details: "Docker" },
    ],
    features: [
      "User registration and login with JWT authentication",
      "Ticket management with Gemini AI category, priority, and response suggestions",
      "Entity Framework Core with SQL Server",
      "Docker support and Swagger API documentation",
    ],
  },
  "Full-Stack Travel Website": {
    slug: "full-stack-travel-website",
    category: "full-stack-backend",
    type: "University group project",
    role: "Team Member — Payments, Security & Styling",
    responsibilities:
      "Contributed payment features, security, and styling as part of the university project team.",
    architecture: [
      { component: "Frontend", details: "React" },
      { component: "Backend/API", details: "Node.js and Express" },
      { component: "Database", details: "MongoDB" },
      { component: "Payments", details: "Stripe integration" },
    ],
    engineeringEvidence: [
      { area: "Testing", details: "Unit testing is listed in the project notes." },
    ],
    features: [
      "Stripe payment integration",
      "Admin dashboard",
      "Authentication and API-based image handling",
      "Unit testing",
    ],
  },
  "Help Connect": {
    slug: "help-connect",
    category: "frontend-ui-ux",
    type: "University project",
    role: "Project Idea Creator, UI/UX Designer, and Frontend Developer",
    responsibilities:
      "Created the original project idea, designed the UI/UX prototype in Figma, and developed the frontend with React and Tailwind CSS.",
    caseStudy: {
      heading: "Origin and university project",
      paragraphs: [
        "The idea began with thinking about how to help an elderly neighbor living alone. I introduced it at university, where it became a full-stack web project and received the highest grade that term.",
      ],
    },
    features: [
      "Community help and support platform",
      "Figma UI/UX prototype",
      "React and Tailwind CSS frontend",
    ],
  },
  "Teacher's Gradebook & Report Card System": {
    slug: "teachers-gradebook-report-card-system",
    category: "frontend-ui-ux",
    githubLinkStatus: "unavailable",
    type: "University team project",
    role: "Frontend Developer and UI/UX Contributor",
    responsibilities:
      "Contributed to the frontend and UI/UX of the team project; no backend or DevOps work is claimed.",
    features: [
      "Teacher grade management",
      "Report card generation",
      "Frontend and UI/UX contributions",
      "Live Figma prototype",
    ],
  },
  "CoReorient OY Website": {
    slug: "coreorient-oy-website",
    category: "professional-work",
    type: "Internship project",
    role: "Web Developer Intern",
    responsibilities:
      "Renewed the existing WordPress website, improved website security, resolved spam-related issues, enhanced SEO, and developed a PHP website from scratch.",
    features: [
      "WordPress website renewal",
      "Website security and spam-related improvements",
      "SEO improvements",
      "PHP website development",
    ],
  },
  "Vesko Mobile App Internship": {
    slug: "vesko-mobile-app-internship",
    category: "professional-work",
    type: "Internship project",
    role: "React Native Frontend Developer Intern",
    responsibilities:
      "Implemented a notification feature and contributed to UI design and color improvements.",
    features: ["Notification feature", "UI design and color improvements"],
  },
  "CRUD Full-Stack Application": {
    slug: "crud",
    category: "full-stack-backend",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt",
    ],
    type: "Project type not specified",
    role: "Developer",
    responsibilities:
      "Developed a React/Vite frontend and an Express/Node.js API using MongoDB and Mongoose for product and supplier management.",
    architecture: [
      { component: "Frontend", details: "React with Vite" },
      { component: "Backend/API", details: "Node.js and Express" },
      { component: "Database", details: "MongoDB with Mongoose" },
      { component: "Authentication", details: "JWT and bcrypt" },
    ],
    features: [
      "Add, edit, and manage products and supplier information",
      "REST API integration and state management",
      "GitHub Pages deployment",
    ],
  },
  "Metropolia Web Development Course": {
    slug: "metropolia-web-development-course",
    category: "full-stack-backend",
    type: "University coursework",
    role: "Coursework contributor",
    responsibilities:
      "Completed practical assignments covering modern full-stack web development concepts and technologies.",
    features: ["Practical full-stack web development assignments"],
  },
  "Metropolia JavaScript Course — Practical Tasks": {
    slug: "metropolia-javascript-course-practical-tasks",
    category: "frontend-ui-ux",
    type: "University coursework",
    role: "Coursework contributor",
    responsibilities:
      "Completed JavaScript and HTML practical assignments focused on frontend web development.",
    features: ["JavaScript programming exercises", "HTML practice"],
  },
  "Employee Management": {
    slug: "employee-management",
    category: "frontend-ui-ux",
    type: "University project",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: ["Manage and display employee data"],
  },
  "Bank Management System": {
    slug: "bank-management-system",
    category: "java-software-engineering",
    githubLinkStatus: "unavailable",
    technologies: [],
    type: "University project",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: ["Core bank management functionality"],
  },
  "Barbershop Website": {
    slug: "barbershop-website",
    category: "frontend-ui-ux",
    githubLinkStatus: "unavailable",
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: ["Responsive layout", "Reusable React components"],
  },
  "React 19 Workshop — Next.js App Router": {
    slug: "react-19-workshop-future-front-development",
    category: "frontend-ui-ux",
    technologies: [
      "React 19",
      "Next.js App Router",
      "TypeScript",
      "Prisma",
      "SQLite",
    ],
    type: "Workshop",
    role: "Workshop participant",
    responsibilities:
      "Explored React 19 Server Components in a Next.js App Router project.",
    features: [
      "React 19 Server Components",
      "Next.js App Router",
      "Prisma and SQLite setup",
    ],
  },
  "LuxeScents Perfume Store": {
    slug: "luxescents-perfume-store",
    category: "frontend-ui-ux",
    technologies: ["HTML", "CSS"],
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual contributions are not documented in the available project notes.",
    features: [
      "Perfume store landing page",
      "HTML and CSS implementation",
    ],
  },
  "Gemini LLM — Text Generation & Dynamic Prompts": {
    slug: "gemini-llm-text-generation-dynamic-prompts",
    category: "ai-automation",
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "Text generation with static and dynamic prompts",
      "Structured responses and REST API endpoints",
      "Input validation, error handling, and Postman testing",
    ],
  },
  "Metropolia AI Service Router": {
    slug: "metropolia-ai-service-router",
    category: "ai-automation",
    type: "University project",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "Analyzes free-text questions and identifies intent",
      "Recommends university services and useful links",
      "Generates example emails",
    ],
  },
  "Python Programming": {
    slug: "python-programming",
    category: "java-software-engineering",
    githubLinkStatus: "unavailable",
    type: "University coursework",
    role: "Coursework contributor",
    responsibilities:
      "Completed practical exercises and projects covering Python programming concepts.",
    features: ["Python programming exercises and projects"],
  },
  "Flight Game — Python Flight Booking Simulation": {
    slug: "flight-game-python-flight-booking-simulation",
    category: "java-software-engineering",
    type: "University group project",
    role: "Team Member",
    responsibilities:
      "Contributed to a group-built Python flight simulation; individual responsibilities are not specified in the project notes.",
    features: [
      "Travel between destinations and track total distance",
      "Silver, Gold, and Diamond membership tiers",
      "Database-backed queries and user-related functionality",
    ],
  },
  "Last Flight — Python Flight Game Simulation": {
    slug: "last-flight-python-flight-game-simulation",
    category: "frontend-ui-ux",
    type: "University group project",
    role: "UI/UX Designer and Frontend Developer",
    responsibilities:
      "Designed the full UI/UX in Figma and implemented the frontend.",
    features: [
      "Travel between destinations and track distance",
      "Silver, Gold, and Diamond membership levels",
      "Figma UI/UX design and frontend implementation",
    ],
  },
  "Metropolia Java Courses": {
    slug: "metropolia-java-courses",
    category: "java-software-engineering",
    githubLinkStatus: "unavailable",
    type: "University coursework",
    role: "Coursework contributor",
    responsibilities:
      "Completed practical programming exercises covering Java fundamentals, object-oriented programming, and JavaFX.",
    features: [
      "Java fundamentals and object-oriented programming",
      "JavaFX and development tools",
    ],
  },
  "Java OOP Team Project": {
    slug: "java-oop-team-project",
    category: "java-software-engineering",
    githubLinkStatus: "unavailable",
    technologies: ["Java"],
    type: "University team project",
    role: "Role not specified",
    responsibilities:
      "The supplied repository URL returned 404 during the audit, so individual contributions could not be verified.",
    features: [],
  },
  "ASCII UI — Abstract Factory": {
    slug: "ascii-ui-abstract-factory",
    category: "java-software-engineering",
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "Generates ASCII buttons, text fields, and checkboxes",
      "Supports two UI styles using the Abstract Factory pattern",
    ],
  },
  "JaCoCo — Temperature Converter Testing & DevOps": {
    slug: "jacoco-java-testing-devops",
    category: "devops-testing",
    technologies: [
      "Java",
      "JavaFX",
      "JUnit 5",
      "JaCoCo",
      "Maven",
      "Jenkins",
      "Docker",
      "Kubernetes",
      "Minikube",
      "SQLite",
    ],
    type: "University project",
    role: "Solo Developer",
    responsibilities:
      "Independently developed the temperature converter, its JUnit 5 tests, and JavaFX/SQLite extension; configured JaCoCo coverage, Jenkins CI/CD, Docker, and a local Kubernetes deployment tested with Minikube.",
    features: [
      "Temperature conversion in a JavaFX application with SQLite persistence",
      "JUnit 5 tests and JaCoCo coverage reporting",
      "Jenkins CI/CD and Docker image pipeline",
      "Local Kubernetes deployment tested with Minikube",
    ],
  },
  "Organization Structure — Composite Pattern": {
    slug: "organization-structure-composite-pattern",
    category: "java-software-engineering",
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "Models departments, employees, and nested departments",
      "Adds and removes organization components",
      "Calculates total salary and prints the structure in XML",
    ],
  },
  "JUnit Testing & Maven Setup": {
    slug: "junit-testing-maven-setup",
    category: "devops-testing",
    githubLinkStatus: "unavailable",
    type: "University project",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "JUnit 5 unit testing",
      "Maven project structure and automated tests",
      "Git branching and project documentation practice",
    ],
  },
  "EV Charging Station Simulation": {
    slug: "ev-charging-station-simulation",
    category: "java-software-engineering",
    type: "University group project",
    role: "Team Member",
    responsibilities:
      "Contributed to a group project focused on object-oriented programming and EV charging station simulation; individual responsibilities are not specified in the project notes.",
    features: ["Simulation of an EV charging station system"],
  },
  "JPA Currency Converter": {
    slug: "jpa-currency-converter",
    category: "java-software-engineering",
    githubLinkStatus: "unavailable",
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "Currency management with JavaFX and Hibernate ORM",
      "JPA persistence, DAO architecture, and database transactions",
      "Multi-window JavaFX interface",
    ],
  },
  "🐾 Virtual Pet (JavaFX)": {
    slug: "virtual-pet-javafx",
    category: "java-software-engineering",
    githubLinkStatus: "unavailable",
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "Virtual pet follows the mouse cursor on a canvas",
      "Dynamic movement speed and bounce animations",
      "JavaFX Canvas, AnimationTimer, and MVC architecture",
    ],
  },
  "Simple Dictionary (JavaFX)": {
    slug: "simple-dictionary-javafx",
    category: "java-software-engineering",
    githubLinkStatus: "unavailable",
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "Search for words and meanings",
      "Add dictionary entries",
      "JavaFX interface using MVC architecture",
    ],
  },
  "Currency Converter (JavaFX + MariaDB)": {
    slug: "currency-converter-javafx-mariadb",
    category: "java-software-engineering",
    githubLinkStatus: "unavailable",
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "Reads exchange rates from MariaDB using JDBC",
      "Supports multiple currencies",
      "Uses MVC and DAO architecture",
    ],
  },
  "Currency Converter JPA": {
    slug: "currency-converter-jpa",
    category: "java-software-engineering",
    githubLinkStatus: "unavailable",
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "Currency conversion with Hibernate ORM, JPA, and MariaDB",
      "Entity relationships and schema generation",
      "DAO architecture and transaction persistence",
    ],
  },
  "Lambda Exercises in Java": {
    slug: "lambda-exercises-in-java",
    category: "java-software-engineering",
    githubLinkStatus: "unavailable",
    type: "University coursework",
    role: "Coursework contributor",
    responsibilities:
      "Completed practical exercises focused on Java lambda expressions, functional interfaces, and collection manipulation.",
    features: [
      "Sorting and filtering collections",
      "Comparator, replaceAll(), and removeIf()",
      "Functional programming with Java lambdas",
    ],
  },
  "Test-Driven Development (TDD) in Java": {
    slug: "test-driven-development-tdd-in-java",
    category: "devops-testing",
    githubLinkStatus: "unavailable",
    type: "University project",
    role: "Developer and Test Author",
    responsibilities:
      "Developed a Palindrome Checker and Shopping Cart using a test-first workflow, automated testing, and refactoring.",
    features: [
      "Palindrome Checker and Shopping Cart",
      "JUnit 5 tests and Maven",
      "Test-first development and refactoring",
    ],
  },
  "Minoo Studio": {
    slug: "minoo-studio",
    category: "frontend-ui-ux",
    technologies: ["React", "Vite"],
    type: "Personal / solo project",
    role: "Solo Developer",
    responsibilities:
      "Independently developed and deployed the website to present freelance web development services.",
    features: [
      "Website presenting freelance web development services",
      "Online presence for potential clients",
    ],
  },
  "Swap Cabinet Search": {
    slug: "swap-cabinet-search",
    category: "frontend-ui-ux",
    technologies: ["React", "CSS"],
    type: "University team project",
    role: "Frontend Developer and Team Member",
    responsibilities:
      "Built React components and developed the UI and responsive CSS; worked on search and filtering, bug fixing, refactoring, testing, and deployment.",
    features: ["Search and filtering", "Responsive interface"],
  },
  "SharTrip — Hackathon Frontend Project": {
    slug: "shartrip-hackathon-frontend",
    category: "frontend-ui-ux",
    type: "Hackathon team project",
    role: "Frontend Team Member",
    responsibilities:
      "Contributed as a member of the frontend team during the SharTrip hackathon project.",
    features: ["Hackathon teamwork", "Frontend contribution"],
  },
  "Kemira AI Visibility Agent": {
    slug: "kemira-ai-visibility-agent",
    category: "ai-automation",
    technologies: ["n8n", "JavaScript", "Gemini AI"],
    type: "Personal / solo prototype",
    role: "Solo Developer",
    responsibilities:
      "Developed an independent AI automation prototype; no official affiliation or proven SEO ranking improvements are claimed.",
    features: [
      "Website analysis and SEO/GEO checks",
      "Communications and news monitoring",
      "Duplicate detection using n8n Data Tables",
    ],
  },
  "Java Map Generator": {
    slug: "java-map-generator",
    category: "java-software-engineering",
    technologies: ["Java"],
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "Generates random city and wilderness RPG maps",
      "Uses the Factory Method design pattern",
    ],
  },
  "Customer Feedback Handler": {
    slug: "customer-feedback-handler",
    category: "java-software-engineering",
    technologies: ["Java"],
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "Routes feedback through a Chain of Responsibility handler sequence",
      "Handles compensation claims, contact requests, suggestions, and general feedback",
    ],
  },
  "Customizable Printer — Decorator Pattern": {
    slug: "customizable-printer-decorator",
    category: "java-software-engineering",
    technologies: ["Java", "Maven"],
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "Composable printer decorators",
      "Transforms output to XML or encoded text",
    ],
  },
  "Algorithm Performance Comparison": {
    slug: "algorithm-performance-comparison",
    category: "java-software-engineering",
    technologies: ["Java"],
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "Compares Bubble Sort, Insertion Sort, and Quick Sort",
      "Uses interchangeable sorting strategies",
      "Measures runtime and checks sorted output",
    ],
  },
  "Game Framework — Template Method": {
    slug: "game-framework-template-method",
    category: "java-software-engineering",
    technologies: ["Java"],
    type: "Project type not specified",
    role: "Role not specified",
    responsibilities:
      "Individual responsibilities are not specified in the project notes.",
    features: [
      "Dice game with players taking turns",
      "First player to reach 20 points wins",
      "Demonstrates the Template Method design pattern",
    ],
  },
  "CourseBridge AI": {
    slug: "coursebridge-ai",
    category: "ai-automation",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Python",
      "Flask",
      "Pydantic",
      "Google GenAI",
      "MongoDB",
      "Docker",
      "Gunicorn",
    ],
    type: "Independent student project",
    role: "Solo Developer",
    responsibilities:
      "Developed a curriculum review prototype with deterministic workload calculations, optional Gemini analysis, exact-source quote verification, and optional MongoDB persistence.",
    architecture: [
      { component: "Frontend", details: "React and TypeScript application" },
      { component: "Backend/API", details: "Flask application serving the UI and API" },
      {
        component: "Services",
        details: "Workload calculation, structured audit, and evidence verification",
      },
      {
        component: "Persistence",
        details: "Optional MongoDB history, disabled by default",
      },
    ],
    engineeringEvidence: [
      {
        area: "AI output validation",
        details:
          "Pydantic schemas validate structured findings and source quotes are checked against the named input.",
      },
      {
        area: "Testing and CI",
        details:
          "Pytest coverage includes API, schemas, services, repositories, and evidence verification; GitHub Actions also checks the frontend and Docker build.",
      },
    ],
    features: [
      "Calculates expected course workload from ECTS and compares it with entered hours",
      "Optionally analyses learning outcomes, materials, and assessment criteria with Gemini",
      "Returns only findings with quoted text present in the named source",
      "Supports optional audit persistence and history",
    ],
  },
  "Cancer Risk Calculator": {
    slug: "cancer-risk-calculator",
    category: "full-stack-backend",
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "CSS",
      "Python",
      "Flask",
      "PostgreSQL",
      "Docker",
      "Docker Compose",
      "Nginx",
    ],
    type: "Independent project",
    role: "Solo Developer",
    responsibilities:
      "Built a React frontend and Flask API for a fictional educational score, connected the calculation to PostgreSQL persistence, and configured the multi-service Docker setup.",
    architecture: [
      { component: "Frontend", details: "React application built with Vite" },
      { component: "Backend/API", details: "Flask REST API" },
      { component: "Database", details: "PostgreSQL calculation records" },
      {
        component: "Containerization",
        details: "Docker Compose with Nginx serving the frontend",
      },
    ],
    engineeringEvidence: [
      {
        area: "Input validation",
        details:
          "The API validates age, smoking status, and family-history values before calculating.",
      },
      {
        area: "Testing",
        details: "A backend API test module is included.",
      },
    ],
    features: [
      "Collects example age, smoking-status, and family-history inputs",
      "Calculates and stores a fictional educational score",
      "Provides health-check and calculation API endpoints",
      "Includes Docker Compose setup and deployment documentation",
    ],
  },
  "Mediator Chat App": {
    slug: "mediator-chat-app",
    category: "java-software-engineering",
    technologies: ["Java", "JavaFX", "Maven"],
    type: "Java assignment",
    role: "Project Developer",
    responsibilities:
      "Implemented a local JavaFX chat interface and Mediator-based message delivery for three users.",
    architecture: [
      { component: "User interface", details: "JavaFX chat windows and controllers" },
      {
        component: "Mediator",
        details: "ChatRoom registers clients and routes messages to recipients",
      },
    ],
    features: [
      "Separate chat windows for Alice, Bob, and Charlie",
      "Recipient selection and message input",
      "Centralized message routing through a ChatRoom mediator",
      "Local operation without network connections",
    ],
  },
  "Bridge Pattern Messaging": {
    slug: "bridge-pattern-messaging",
    category: "java-software-engineering",
    technologies: ["Java"],
    type: "Java design pattern assignment",
    role: "Project Developer",
    responsibilities:
      "Extended a Java messaging example with a push-notification implementation and added it to the program demonstration.",
    architecture: [
      {
        component: "Abstraction",
        details: "Message types include personal and business messages",
      },
      {
        component: "Implementation",
        details:
          "Delivery implementations include email, SMS, instant messaging, and push notification",
      },
    ],
    engineeringEvidence: [
      {
        area: "Manual verification",
        details:
          "The README documents compiling and running the original methods and the added push-notification example.",
      },
    ],
    features: [
      "Separates message types from delivery implementations with the Bridge pattern",
      "Supports email, SMS, and instant-message output",
      "Adds a push-notification implementation without changing message classes",
    ],
  },
  "Computer Builder": {
    slug: "computer-builder",
    category: "java-software-engineering",
    technologies: ["Java"],
    type: "Java design pattern assignment",
    role: "Project Developer",
    responsibilities:
      "Implemented gaming and office computer builders and used a director to coordinate their construction steps.",
    architecture: [
      { component: "Product", details: "Computer stores the configured components" },
      {
        component: "Builders",
        details: "GamingComputerBuilder and OfficeComputerBuilder implement ComputerBuilder",
      },
      {
        component: "Director",
        details: "ComputerDirector invokes the construction steps",
      },
    ],
    features: [
      "Builds gaming and office computer configurations",
      "Configures processor, RAM, storage, graphics card, and operating system",
      "Demonstrates the Builder pattern with a shared interface and director",
    ],
  },
  "Memento Pattern Project": {
    slug: "memento-pattern-project",
    category: "java-software-engineering",
    technologies: ["Java", "JavaFX", "Maven"],
    type: "Java design pattern assignment",
    role: "Project Developer",
    responsibilities:
      "Extended a JavaFX course example with redo, a timestamped history window, and restoration of selected saved states.",
    architecture: [
      { component: "User interface", details: "JavaFX state editor and history window" },
      {
        component: "State history",
        details: "Memento objects preserve and restore saved GUI states",
      },
    ],
    features: [
      "Undo changes with Ctrl+Z and redo with Ctrl+Y",
      "View saved states with timestamps",
      "Select a saved state from the history window and restore it",
    ],
  },
  "Calendar Adapter": {
    slug: "calendar-adapter",
    category: "java-software-engineering",
    technologies: ["Java", "java.util.Calendar"],
    type: "Java design pattern assignment",
    role: "Project Developer",
    responsibilities:
      "Implemented a date-operation interface and an adapter that delegates its operations to java.util.Calendar.",
    architecture: [
      {
        component: "Target interface",
        details: "NewDateInterface defines date access and day advancement operations",
      },
      {
        component: "Adapter",
        details: "CalendarToNewDateAdapter translates those operations to Calendar",
      },
    ],
    engineeringEvidence: [
      {
        area: "Demonstration",
        details:
          "The main program and README show a date advanced across a month boundary.",
      },
    ],
    features: [
      "Sets and reads day, month, and year through a small interface",
      "Advances a date by a requested number of days",
      "Demonstrates the Adapter pattern with java.util.Calendar",
    ],
  },
};

export const myProjects = projectRecords.map((project) => {
  const metadata = projectMetadata[project.projectTitle];

  if (!metadata) {
    throw new Error(`Missing portfolio metadata for "${project.projectTitle}".`);
  }

  const { category: categorySlug, ...details } = metadata;

  return {
    ...project,
    ...details,
    categorySlug,
    role:
      details.role === "Role not specified"
        ? "Contribution details not documented"
        : details.role,
    type:
      details.type === "Project type not specified"
        ? "Type not listed in project notes"
        : details.type,
    technologies: details.technologies || project.category,
  };
});
