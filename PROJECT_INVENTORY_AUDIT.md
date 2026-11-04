# Project Inventory Audit

## Summary

- **Unique projects in the catalog:** 42.
- **Projects added from the supplied checklist:** 1 — Java OOP Team Project.
- **Projects deleted:** 0.
- **Duplicate catalog records:** 0 duplicate titles or detail slugs.
- **Unresolved candidate not added:** “Another existing web project,” supplied with `MiksuNy/web-project` and `web-project-k172.onrender.com`. Both URLs were unavailable during this audit and the project has no confirmed title or description. It is listed in [PROJECT_LINK_AUDIT.md](./PROJECT_LINK_AUDIT.md) pending confirmation.
- **Category counts:** Full-Stack & Backend Development 4; Frontend & UI/UX Development 10; Mobile Development 1; AI & Automation 3; DevOps & Software Testing 3; Java & Software Engineering 19; Professional & Internship Projects 2.
- **Images:** 22 projects have one or more local screenshots; 20 need a screenshot. See [PROJECT_IMAGE_AUDIT.md](./PROJECT_IMAGE_AUDIT.md).

The existing seven-category structure and three-level project routes were retained. Every catalog record has a unique detail slug. No project was discarded because a repository or deployment was unavailable.

## Catalog cross-check

| Project | Category | Detail route | Checklist disposition |
|---|---|---|---|
| APUA — Help & Support Mobile App | Mobile Development | `/projects/details/apua-help-support-mobile-app` | Existing; preserved |
| HelpDesk Ticket System API | Full-Stack & Backend Development | `/projects/details/helpdesk-ticket-system-api` | Existing; supplied repository matched |
| Full-Stack Travel Website | Full-Stack & Backend Development | `/projects/details/full-stack-travel-website` | Existing; README demo and contribution details added |
| Help Connect | Frontend & UI/UX Development | `/projects/details/help-connect` | Existing; organization and Figma links matched |
| Teacher's Gradebook & Report Card System | Frontend & UI/UX Development | `/projects/details/teachers-gradebook-report-card-system` | Existing; links retained in audit despite verification failures |
| CoReorient OY Website | Professional & Internship Projects | `/projects/details/coreorient-oy-website` | Existing; spelling and repository preserved |
| Vesko Mobile App Internship | Professional & Internship Projects | `/projects/details/vesko-mobile-app-internship` | Existing; private/no public repository |
| CRUD Full-Stack Application | Full-Stack & Backend Development | `/projects/details/crud` | Existing; React/Node repository and demo matched |
| Metropolia Web Development Course | Full-Stack & Backend Development | `/projects/details/metropolia-web-development-course` | Existing; repository matched |
| Metropolia JavaScript Course — Practical Tasks | Frontend & UI/UX Development | `/projects/details/metropolia-javascript-course-practical-tasks` | Existing; repository matched |
| Employee Management | Frontend & UI/UX Development | `/projects/details/employee-management` | Existing; repository matched |
| Bank Management System | Java & Software Engineering | `/projects/details/bank-management-system` | Existing; repository URL unavailable; implementation language not inferred |
| Barbershop Website | Frontend & UI/UX Development | `/projects/details/barbershop-website` | Existing; repository URL unavailable |
| React 19 Workshop — Next.js App Router | Frontend & UI/UX Development | `/projects/details/react-19-workshop-future-front-development` | Existing; repository matched |
| LuxeScents Perfume Store | Frontend & UI/UX Development | `/projects/details/luxescents-perfume-store` | Existing; repository and demo matched |
| Gemini LLM — Text Generation & Dynamic Prompts | AI & Automation | `/projects/details/gemini-llm-text-generation-dynamic-prompts` | Existing; repository matched |
| Metropolia AI Service Router | AI & Automation | `/projects/details/metropolia-ai-service-router` | Existing; repository and demo matched |
| Python Programming | Java & Software Engineering | `/projects/details/python-programming` | Existing; supplied coursework repository unavailable |
| Flight Game — Python Flight Booking Simulation | Java & Software Engineering | `/projects/details/flight-game-python-flight-booking-simulation` | Existing; separate from Last Flight; supplied repository unavailable |
| Last Flight — Python Flight Game Simulation | Frontend & UI/UX Development | `/projects/details/last-flight-python-flight-game-simulation` | Existing; separate repository, image, and Figma link retained |
| Metropolia Java Courses | Java & Software Engineering | `/projects/details/metropolia-java-courses` | Existing; parent repository unavailable |
| Java OOP Team Project | Java & Software Engineering | `/projects/details/java-oop-team-project` | **Added** from checklist; repository unavailable; details and role left unclaimed |
| ASCII UI — Abstract Factory | Java & Software Engineering | `/projects/details/ascii-ui-abstract-factory` | Existing; repository matched |
| JaCoCo — Temperature Converter Testing & DevOps | DevOps & Software Testing | `/projects/details/jacoco-java-testing-devops` | Existing; Temperature Converter is the same repository/project, not a duplicate |
| Organization Structure — Composite Pattern | Java & Software Engineering | `/projects/details/organization-structure-composite-pattern` | Existing; repository matched |
| JUnit Testing & Maven Setup | DevOps & Software Testing | `/projects/details/junit-testing-maven-setup` | Existing; branch link unavailable; kept separate from JaCoCo |
| EV Charging Station Simulation | Java & Software Engineering | `/projects/details/ev-charging-station-simulation` | Existing; no repository link supplied or verified |
| JPA Currency Converter | Java & Software Engineering | `/projects/details/jpa-currency-converter` | Existing; branch link unavailable; not merged |
| Virtual Pet (JavaFX) | Java & Software Engineering | `/projects/details/virtual-pet-javafx` | Existing; branch link unavailable |
| Simple Dictionary (JavaFX) | Java & Software Engineering | `/projects/details/simple-dictionary-javafx` | Existing; branch link unavailable |
| Currency Converter (JavaFX + MariaDB) | Java & Software Engineering | `/projects/details/currency-converter-javafx-mariadb` | Existing; JDBC branch link unavailable |
| Currency Converter JPA | Java & Software Engineering | `/projects/details/currency-converter-jpa` | Existing; separate JPA transactions branch candidate kept pending confirmation |
| Lambda Exercises in Java | Java & Software Engineering | `/projects/details/lambda-exercises-in-java` | Existing; branch link unavailable |
| Test-Driven Development (TDD) in Java | DevOps & Software Testing | `/projects/details/test-driven-development-tdd-in-java` | Existing; branch link unavailable |
| Minoo Studio | Frontend & UI/UX Development | `/projects/details/minoo-studio` | Existing; repository and live demo preserved |
| Swap Cabinet Search | Frontend & UI/UX Development | `/projects/details/swap-cabinet-search` | Existing; repository reachable, project identity needs confirmation |
| Kemira AI Visibility Agent | AI & Automation | `/projects/details/kemira-ai-visibility-agent` | Existing; repository, README documentation, evidence links, and images matched |
| Java Map Generator | Java & Software Engineering | `/projects/details/java-map-generator` | Existing; repository screenshots added |
| Customer Feedback Handler | Java & Software Engineering | `/projects/details/customer-feedback-handler` | Existing; repository matched |
| Customizable Printer — Decorator Pattern | Java & Software Engineering | `/projects/details/customizable-printer-decorator` | Existing; repository matched |
| Algorithm Performance Comparison | Java & Software Engineering | `/projects/details/algorithm-performance-comparison` | Existing; repository matched |
| Game Framework — Template Method | Java & Software Engineering | `/projects/details/game-framework-template-method` | Existing; repository matched |

## Duplicate and identity decisions

- **CRUD / Java CRUD:** The supplied `Minoo-YH/Crud` repository is a React/Vite frontend with an Express/Node backend and MongoDB/Mongoose. It is represented once as **CRUD Full-Stack Application**. No separate Java CRUD repository was verified, so no Java record or Java technologies were invented.
- **Temperature Converter / JaCoCo:** The README for `Minoo-YH/JaCoC0` documents the Temperature Converter testing and DevOps work. They remain one project record.
- **Flight Game / Last Flight:** Kept as separate projects. They have different supplied repository URLs and distinct existing images; no merge was made.
- **Java coursework branches:** The JUnit, JPA, Virtual Pet, Dictionary, JDBC, Lambda, and TDD records remain individual projects even though their supplied branch links share `java-course`. The parent and branch URLs were unavailable, so potential overlap cannot be confirmed.
- **JPA entries:** “JPA Currency Converter” and “Currency Converter JPA” remain separate pending confirmation of which source project corresponds to `feature/jpa-currency-converter` versus `feature/jpa-transactions`.
- **Java OOP Team Project:** Added as a distinct checklist item. Only its supplied title and Java/OOP/team context are stated; no implementation features or individual role are claimed.
- **Help Connect organization:** `github.com/ProjectHelpConnect` is an organization URL, not a project repository. It is labeled and assigned to Help Connect. The organization listing exposed only its `.github` repository during the audit.
- **Swap Cabinet Search:** The supplied repository responds, but its README identifies a generic Sharetribe template. The URL is preserved, but the project's repository identity and individual contributions need confirmation.
- **Unmatched MiksuNy web project:** The supplied `MiksuNy/web-project` and `web-project-k172.onrender.com` links could not be verified and did not identify a confirmed catalog title. No speculative project record was created.
- **Category fit:** The required seven-category taxonomy has no Python category. Python coursework and Flight Game therefore remain in Java & Software Engineering; confirm if you prefer another existing category.

## Items requiring your confirmation

1. Is `MiksuNy/web-project` a separate project? If yes, provide its actual title, short description, technologies, your role, and a working repository/demo URL.
2. Is `ProjectHelpConnect` the organization for Help Connect, and is there a specific code repository within it?
3. Is Swap Cabinet Search the correct repository for the named team project?
4. Do “JPA Currency Converter” and “Currency Converter JPA” represent separate projects? Which supplied branch belongs to each?
5. Are the Java course branch assignments and JUnit/Maven assignment distinct from the umbrella coursework and JaCoCo project?
6. Is there a separate Java CRUD project? The supplied `Crud` repository is not Java.
7. Please provide replacement repository URLs or confirm the project details for the unavailable Bank, Teacher's Gradebook, Python coursework/Flight Game, Java coursework branches, and Java OOP Team Project links.
