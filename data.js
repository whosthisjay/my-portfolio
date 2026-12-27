/* ==========================================================================
   Jay Parmar — Portfolio Data & Virtual IntelliJ Project Files
   Source of truth: Jay Parmar Resume (exact verified details)
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Jay Parmar",
    role: "Java Backend Developer | Java Full Stack Developer",
    shortRole: "Java / Spring Boot Developer",
    location: "Ahmedabad, Gujarat",
    phone: "+91-8401850452",
    email: "pjay24982@gmail.com",
    linkedin: "https://linkedin.com/in/whosthisjay",
    linkedinLabel: "linkedin.com/in/whosthisjay",
    github: "https://github.com/whosthisjay",
    githubLabel: "github.com/whosthisjay",
    experienceYears: "1+ Year",
    domains: ["e-Tender", "e-Auction", "e-Governance"],
    avatar: "assets/jay-parmar-avatar.png",
    resumePdf: "assets/Jay_Parmar_Resume.pdf",
    summary:
      "Java Developer with 1+ year of experience developing and maintaining enterprise applications in the e-Tender, e-Auction, and e-Governance domains. Skilled in Java 8/17, Spring Boot, Spring MVC, Spring Data JPA, Hibernate, REST APIs, SQL, and Angular. Hands-on experience with backend business logic, API integration, database query optimization, production debugging, and application security. Familiar with microservices, Redis, Kafka, RabbitMQ, Docker, and CI/CD workflows."
  },

  skills: [
    {
      category: "Programming",
      items: ["Java 8/17", "SQL", "JavaScript", "TypeScript"]
    },
    {
      category: "Java & Backend",
      items: ["Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate", "JDBC", "RESTful APIs"]
    },
    {
      category: "Security",
      items: ["Spring Security", "JWT", "Role-Based Access Control (RBAC)"]
    },
    {
      category: "Microservices & Messaging",
      items: ["Microservices", "OpenFeign", "WebClient", "RestTemplate", "Apache Kafka", "RabbitMQ"]
    },
    {
      category: "Databases & Caching",
      items: ["Oracle Database", "PostgreSQL", "MySQL", "Redis", "Joins", "Indexing", "Subqueries", "Query Optimization"]
    },
    {
      category: "Frontend",
      items: ["Angular", "HTML5", "CSS3"]
    },
    {
      category: "Tools & DevOps",
      items: ["Git", "GitHub Actions", "GitLab CI/CD", "Docker", "Docker Compose", "Apache Tomcat", "Nginx", "IntelliJ IDEA", "Postman"]
    }
  ],

  experience: [
    {
      company: "Xomic Infotech Pvt. Ltd.",
      role: "Java Full Stack Developer",
      location: "Ahmedabad, Gujarat",
      period: "August 2025 – August 2026",
      highlights: [
        "Developed and maintained backend and full-stack modules for enterprise e-Tender, e-Auction, and Draw Management platforms using Java, Spring Boot, Spring Data JPA, Hibernate, and Angular.",
        "Designed and integrated RESTful APIs for bid submissions, tender workflows, and frontend-backend data exchange.",
        "Implemented JWT-based authentication and role-based access control (RBAC) using Spring Security to secure application endpoints.",
        "Improved database query efficiency through composite indexing, SQL join optimization, and resolution of Hibernate N+1 fetch issues.",
        "Used Redis caching for frequently accessed master data and Docker to containerize backend services for consistent deployments.",
        "Upgraded legacy Java, Spring Boot, and Angular dependencies; investigated production issues through server-log analysis, debugging, and root-cause analysis."
      ]
    }
  ],

  projects: [
    {
      id: "hsvp",
      fileId: "HsvpEAuctionPortal.java",
      name: "HSVP e-Auction Portal",
      client: "Haryana Shehri Vikas Pradhikaran",
      tech: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "Angular", "MySQL", "PostgreSQL", "Redis"],
      highlights: [
        "Implemented and maintained property-auction workflows, including bid validation, Earnest Money Deposit (EMD) status tracking, and live auction operations.",
        "Built workflow enhancements across Angular forms and components and Spring Boot REST controllers to support user verification and approval processes.",
        "Optimized high-frequency SQL queries, refined JPA mappings, and cached lookup data in Redis to help reduce database load during active bidding windows."
      ],
      architecture: [
        { title: "Angular UI", sub: "Forms & Verification", tone: "accent-blue" },
        { title: "REST Controllers", sub: "Spring Boot APIs", tone: "accent-green" },
        { title: "Auction Workflows", sub: "Bid / EMD Validation", tone: "accent-orange" },
        { title: "JPA + Hibernate", sub: "MySQL / PostgreSQL", tone: "accent-purple" },
        { title: "Redis Cache", sub: "Lookup Data", tone: "accent-blue" }
      ]
    },
    {
      id: "idbi",
      fileId: "IdbiAuctionTenderPlatform.java",
      name: "IDBI e-Auction & e-Tender Platform",
      client: "Enterprise Banking / e-Tender Platform",
      tech: ["Java", "Spring Boot", "Microservices", "OpenFeign", "Apache Kafka", "RabbitMQ", "Spring Security", "Oracle Database", "Docker", "GitLab CI/CD"],
      highlights: [
        "Developed and maintained independent Spring Boot microservices supporting tender publishing, bid evaluation, and automated draw processing.",
        "Integrated synchronous REST communication using OpenFeign and RestTemplate, alongside asynchronous event messaging using Kafka and RabbitMQ for notifications.",
        "Tuned Oracle SQL queries and database indexes while managing Docker container builds and automated CI/CD deployment workflows."
      ],
      architecture: [
        { title: "Spring Security", sub: "JWT + RBAC", tone: "accent-orange" },
        { title: "Microservices", sub: "Tender / Bid / Draw", tone: "accent-green" },
        { title: "OpenFeign / REST", sub: "Sync Calls", tone: "accent-blue" },
        { title: "Kafka & RabbitMQ", sub: "Async Events", tone: "accent-purple" },
        { title: "Oracle + Docker", sub: "GitLab CI/CD", tone: "accent-orange" }
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Engineering in Computer Science",
      institution: "Gandhinagar University",
      location: "Ahmedabad, Gujarat",
      period: "2019 – 2023",
      cgpa: "7.5/10"
    }
  ],

  /* Git Career Timeline */
  gitLog: [
    {
      hash: "a91f4c2",
      branch: "HEAD -> main",
      message: "feat(idbi): microservices, OpenFeign, Kafka & RabbitMQ workflows",
      meta: "Xomic Infotech · Aug 2025 – Aug 2026",
      kind: "milestone",
      file: "IdbiAuctionTenderPlatform.java"
    },
    {
      hash: "7d3e08b",
      branch: "origin/main",
      message: "perf(hsvp): optimize SQL joins, JPA mappings & Redis lookup cache",
      meta: "Haryana Shehri Vikas Pradhikaran",
      kind: "milestone",
      file: "HsvpEAuctionPortal.java"
    },
    {
      hash: "5c2a914",
      branch: "",
      message: "sec(auth): implement JWT authentication & RBAC with Spring Security",
      meta: "Xomic Infotech Pvt. Ltd.",
      kind: "default",
      file: "XomicInfotech.java"
    },
    {
      hash: "4b88d10",
      branch: "",
      message: "feat(role): join Xomic Infotech as Java Full Stack Developer",
      meta: "Ahmedabad, Gujarat · August 2025",
      kind: "default",
      file: "XomicInfotech.java"
    },
    {
      hash: "1f0e2c9",
      branch: "tag: v1.0-grad",
      message: "edu(degree): B.E. in Computer Science — CGPA 7.5/10",
      meta: "Gandhinagar University · 2019 – 2023",
      kind: "edu",
      file: "Education.java"
    }
  ],

  /* Services Tool Window */
  services: [
    { name: "portfolio-app", sub: "Spring Boot · Java 17 LTS", status: "up", file: "PortfolioApplication.java" },
    { name: "hsvp-eauction-svc", sub: "Bid Validation · EMD Tracking", status: "up", file: "HsvpEAuctionPortal.java" },
    { name: "idbi-tender-svc", sub: "Microservices · OpenFeign", status: "up", file: "IdbiAuctionTenderPlatform.java" },
    { name: "redis-cache", sub: "Master & Lookup Data Cache", status: "ready", file: "application.yml" },
    { name: "kafka-rabbitmq", sub: "Async Notification Events", status: "ready", file: "IdbiAuctionTenderPlatform.java" },
    { name: "contact-rest-api", sub: "POST /api/v1/messages", status: "up", file: "ContactController.java" }
  ],

  /* Maven Tool Window */
  mavenDeps: [
    { name: "spring-boot-starter-web", ver: "3.3.x" },
    { name: "spring-boot-starter-data-jpa", ver: "hibernate" },
    { name: "spring-boot-starter-security", ver: "jwt-rbac" },
    { name: "spring-cloud-starter-openfeign", ver: "sync-rest" },
    { name: "spring-kafka", ver: "events" },
    { name: "spring-boot-starter-amqp", ver: "rabbitmq" },
    { name: "spring-boot-starter-data-redis", ver: "caching" },
    { name: "postgresql / mysql / ojdbc", ver: "rdbms" },
    { name: "angular-frontend-module", ver: "ts-spa" },
    { name: "docker-compose / gitlab-ci", ver: "devops" }
  ],

  /* Database Tool Window */
  databases: [
    { name: "Oracle Database", sub: "IDBI · SQL tuning & indexes", file: "schema-highlights.sql" },
    { name: "PostgreSQL", sub: "HSVP · relational queries", file: "schema-highlights.sql" },
    { name: "MySQL", sub: "HSVP · composite indexing", file: "schema-highlights.sql" },
    { name: "Redis", sub: "Master & lookup caching", file: "application.yml" }
  ],

  /* Project Tree Hierarchy */
  fileTree: [
    {
      name: "jay-parmar-portfolio",
      type: "root",
      expanded: true,
      meta: "[portfolio]",
      children: [
        {
          name: "src",
          type: "folder",
          expanded: true,
          children: [
            {
              name: "main",
              type: "folder",
              expanded: true,
              children: [
                {
                  name: "java",
                  type: "folder",
                  expanded: true,
                  children: [
                    {
                      name: "dev.jayparmar",
                      type: "pkg",
                      expanded: true,
                      children: [
                        { name: "PortfolioApplication.java", type: "file", fileId: "PortfolioApplication.java" },
                        {
                          name: "profile",
                          type: "pkg",
                          expanded: true,
                          children: [
                            { name: "AboutMe.java", type: "file", fileId: "AboutMe.java" },
                            { name: "Education.java", type: "file", fileId: "Education.java" }
                          ]
                        },
                        {
                          name: "experience",
                          type: "pkg",
                          expanded: true,
                          children: [
                            { name: "XomicInfotech.java", type: "file", fileId: "XomicInfotech.java" }
                          ]
                        },
                        {
                          name: "projects",
                          type: "pkg",
                          expanded: true,
                          children: [
                            { name: "HsvpEAuctionPortal.java", type: "file", fileId: "HsvpEAuctionPortal.java" },
                            { name: "IdbiAuctionTenderPlatform.java", type: "file", fileId: "IdbiAuctionTenderPlatform.java" }
                          ]
                        },
                        {
                          name: "skills",
                          type: "pkg",
                          expanded: true,
                          children: [
                            { name: "TechnicalStack.java", type: "file", fileId: "TechnicalStack.java" }
                          ]
                        },
                        {
                          name: "contact",
                          type: "pkg",
                          expanded: true,
                          children: [
                            { name: "ContactController.java", type: "file", fileId: "ContactController.java" }
                          ]
                        }
                      ]
                    }
                  ]
                },
                {
                  name: "resources",
                  type: "folder",
                  expanded: true,
                  children: [
                    { name: "application.yml", type: "file", fileId: "application.yml" },
                    { name: "schema-highlights.sql", type: "file", fileId: "schema-highlights.sql" },
                    { name: "skills.json", type: "file", fileId: "skills.json" }
                  ]
                }
              ]
            }
          ]
        },
        {
          name: "docs",
          type: "folder",
          expanded: true,
          children: [
            { name: "README.md", type: "file", fileId: "README.md" },
            { name: "Jay_Parmar_Resume.pdf", type: "download", href: "assets/Jay_Parmar_Resume.pdf" }
          ]
        },
        {
          name: ".github/workflows",
          type: "folder",
          expanded: false,
          children: [
            { name: "ci-cd.yml", type: "file", fileId: "ci-cd.yml" }
          ]
        },
        { name: "pom.xml", type: "file", fileId: "pom.xml" }
      ]
    }
  ],

  /* Virtual Files Content & Metadata */
  files: {
    "PortfolioApplication.java": {
      id: "PortfolioApplication.java",
      label: "PortfolioApplication.java",
      icon: "spring",
      iconText: "S",
      lang: "Java 17",
      breadcrumbs: ["jay-parmar-portfolio", "src", "main", "java", "dev.jayparmar", "PortfolioApplication.java"],
      hasOverview: true,
      structure: [
        { kind: "a", name: "@SpringBootApplication", line: 15 },
        { kind: "c", name: "PortfolioApplication", line: 16 },
        { kind: "f", name: "DEVELOPER", line: 18 },
        { kind: "f", name: "LOCATION", line: 19 },
        { kind: "m", name: "main(String[] args)", line: 21 },
        { kind: "m", name: "portfolioSummary()", line: 26 }
      ],
      code: `package dev.jayparmar;

import dev.jayparmar.contact.ContactController;
import dev.jayparmar.experience.XomicInfotech;
import dev.jayparmar.profile.AboutMe;
import dev.jayparmar.projects.HsvpEAuctionPortal;
import dev.jayparmar.projects.IdbiAuctionTenderPlatform;
import dev.jayparmar.skills.TechnicalStack;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

/**
 * Entry point for Jay Parmar's interactive IntelliJ IDEA portfolio.
 * Click the green ▶ icon on main() to boot the simulated Spring context!
 */
@SpringBootApplication
public class PortfolioApplication {

    public static final String DEVELOPER = "Jay Parmar";
    public static final String ROLE = "Java Backend Developer | Java Full Stack Developer";
    public static final String LOCATION = "Ahmedabad, Gujarat";

    public static void main(String[] args) {
        SpringApplication.run(PortfolioApplication.class, args);
    }

    @Bean
    public DeveloperProfile portfolioSummary() {
        return DeveloperProfile.builder()
            .profile(AboutMe.summary())
            .experience(XomicInfotech.ROLE_SUMMARY)
            .projects(HsvpEAuctionPortal.NAME, IdbiAuctionTenderPlatform.NAME)
            .stack(TechnicalStack.PRIMARY_STACK)
            .contact(ContactController.BASE_PATH)
            .build();
    }
}`,
      gutterIcons: { 17: "spring", 24: "run" },
      vision: {
        18: ["1 usage", "Jay Parmar · Xomic Infotech"],
        24: ["Run 'PortfolioApplication.main()'", "action:run"]
      },
      links: {
        "AboutMe": "AboutMe.java",
        "XomicInfotech": "XomicInfotech.java",
        "HsvpEAuctionPortal": "HsvpEAuctionPortal.java",
        "IdbiAuctionTenderPlatform": "IdbiAuctionTenderPlatform.java",
        "TechnicalStack": "TechnicalStack.java",
        "ContactController": "ContactController.java"
      }
    },

    "AboutMe.java": {
      id: "AboutMe.java",
      label: "AboutMe.java",
      icon: "java",
      iconText: "C",
      lang: "Java 17",
      breadcrumbs: ["jay-parmar-portfolio", "src", "main", "java", "dev.jayparmar", "profile", "AboutMe.java"],
      structure: [
        { kind: "c", name: "AboutMe", line: 9 },
        { kind: "f", name: "FULL_NAME", line: 11 },
        { kind: "f", name: "DOMAINS", line: 14 },
        { kind: "m", name: "summary()", line: 19 },
        { kind: "m", name: "coreStrengths()", line: 30 }
      ],
      code: `package dev.jayparmar.profile;

import java.util.List;

/**
 * Professional profile of Jay Parmar.
 * Enterprise Java developer focused on reliable backend systems and clean APIs.
 */
public final class AboutMe {

    public static final String FULL_NAME = "Jay Parmar";
    public static final String TITLE = "Java Backend Developer | Java Full Stack Developer";
    public static final String LOCATION = "Ahmedabad, Gujarat";
    public static final String EXPERIENCE = "1+ year";
    public static final List<String> DOMAINS = List.of(
        "e-Tender",
        "e-Auction",
        "e-Governance"
    );

    public static String summary() {
        return """
            Java Developer with 1+ year of experience developing and maintaining
            enterprise applications in the e-Tender, e-Auction, and e-Governance
            domains. Skilled in Java 8/17, Spring Boot, Spring MVC, Spring Data JPA,
            Hibernate, REST APIs, SQL, and Angular. Hands-on experience with backend
            business logic, API integration, database query optimization, production
            debugging, and application security. Familiar with microservices, Redis,
            Kafka, RabbitMQ, Docker, and CI/CD workflows.
            """;
    }

    public static List<String> coreStrengths() {
        return List.of(
            "Backend business logic & RESTful API integration",
            "Spring Security, JWT authentication & RBAC",
            "SQL query tuning, indexing & Hibernate N+1 fixes",
            "Production debugging, server-log analysis & RCA",
            "Microservices, Redis caching, Kafka, RabbitMQ & Docker"
        );
    }
}`,
      vision: { 9: ["2 usages", "profile module"] }
    },

    "Education.java": {
      id: "Education.java",
      label: "Education.java",
      icon: "java",
      iconText: "R",
      lang: "Java 17",
      breadcrumbs: ["jay-parmar-portfolio", "src", "main", "java", "dev.jayparmar", "profile", "Education.java"],
      structure: [
        { kind: "c", name: "Education (record)", line: 8 },
        { kind: "m", name: "bachelorsDegree()", line: 16 }
      ],
      code: `package dev.jayparmar.profile;

/**
 * Academic qualification modeled as a Java 17 record.
 */
public record Education(
    String degree,
    String university,
    String location,
    String duration,
    String cgpa
) {

    public static Education bachelorsDegree() {
        return new Education(
            "Bachelor of Engineering in Computer Science",
            "Gandhinagar University",
            "Ahmedabad, Gujarat",
            "2019 – 2023",
            "7.5/10"
        );
    }
}`,
      vision: { 6: ["Java 17 record", "Gandhinagar University"] }
    },

    "XomicInfotech.java": {
      id: "XomicInfotech.java",
      label: "XomicInfotech.java",
      icon: "spring",
      iconText: "S",
      lang: "Java 17",
      breadcrumbs: ["jay-parmar-portfolio", "src", "main", "java", "dev.jayparmar", "experience", "XomicInfotech.java"],
      structure: [
        { kind: "a", name: "@Service", line: 12 },
        { kind: "c", name: "XomicInfotech", line: 13 },
        { kind: "f", name: "COMPANY", line: 15 },
        { kind: "m", name: "responsibilities()", line: 22 },
        { kind: "m", name: "deliveredModules()", line: 38 }
      ],
      code: `package dev.jayparmar.experience;

import org.springframework.stereotype.Service;
import java.util.List;

/**
 * Professional Experience — Xomic Infotech Pvt. Ltd.
 * Location: Ahmedabad, Gujarat
 * Duration: August 2025 – August 2026
 */
@Service
public class XomicInfotech {

    public static final String COMPANY = "Xomic Infotech Pvt. Ltd.";
    public static final String ROLE = "Java Full Stack Developer";
    public static final String LOCATION = "Ahmedabad, Gujarat";
    public static final String PERIOD = "August 2025 – August 2026";
    public static final String ROLE_SUMMARY =
        "Java Full Stack Developer @ Xomic Infotech Pvt. Ltd. (Aug 2025 – Aug 2026)";

    public List<String> responsibilities() {
        return List.of(
            "Developed and maintained backend and full-stack modules for enterprise "
                + "e-Tender, e-Auction, and Draw Management platforms using Java, "
                + "Spring Boot, Spring Data JPA, Hibernate, and Angular.",
            "Designed and integrated RESTful APIs for bid submissions, tender workflows, "
                + "and frontend-backend data exchange.",
            "Implemented JWT-based authentication and role-based access control (RBAC) "
                + "using Spring Security to secure application endpoints.",
            "Improved database query efficiency through composite indexing, SQL join "
                + "optimization, and resolution of Hibernate N+1 fetch issues.",
            "Used Redis caching for frequently accessed master data and Docker to "
                + "containerize backend services for consistent deployments.",
            "Upgraded legacy Java, Spring Boot, and Angular dependencies; investigated "
                + "production issues through server-log analysis, debugging, and root-cause analysis."
        );
    }

    public List<String> deliveredModules() {
        return List.of(
            "HsvpEAuctionPortal.java",
            "IdbiAuctionTenderPlatform.java"
        );
    }
}`,
      gutterIcons: { 11: "spring" },
      vision: { 12: ["1 usage", "August 2025 – August 2026"] },
      links: {
        "HsvpEAuctionPortal.java": "HsvpEAuctionPortal.java",
        "IdbiAuctionTenderPlatform.java": "IdbiAuctionTenderPlatform.java"
      }
    },

    "HsvpEAuctionPortal.java": {
      id: "HsvpEAuctionPortal.java",
      label: "HsvpEAuctionPortal.java",
      icon: "spring",
      iconText: "S",
      lang: "Java 17",
      projectId: "hsvp",
      breadcrumbs: ["jay-parmar-portfolio", "src", "main", "java", "dev.jayparmar", "projects", "HsvpEAuctionPortal.java"],
      structure: [
        { kind: "a", name: "@Service", line: 15 },
        { kind: "c", name: "HsvpEAuctionPortal", line: 16 },
        { kind: "m", name: "techStack()", line: 23 },
        { kind: "m", name: "handlePropertyAuction()", line: 30 },
        { kind: "m", name: "buildVerificationWorkflows()", line: 38 },
        { kind: "m", name: "optimizeBiddingQueries()", line: 45 }
      ],
      code: `package dev.jayparmar.projects;

import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import java.util.List;

/**
 * Key Project: HSVP e-Auction Portal
 * Organization: Haryana Shehri Vikas Pradhikaran
 *
 * Tech Stack: Java, Spring Boot, Spring Data JPA, Hibernate,
 *             Angular, MySQL, PostgreSQL, Redis
 */
@Service
public class HsvpEAuctionPortal {

    public static final String NAME = "HSVP e-Auction Portal";
    public static final String CLIENT = "Haryana Shehri Vikas Pradhikaran";

    public List<String> techStack() {
        return List.of(
            "Java", "Spring Boot", "Spring Data JPA", "Hibernate",
            "Angular", "MySQL", "PostgreSQL", "Redis"
        );
    }

    public String handlePropertyAuction() {
        return "Implemented and maintained property-auction workflows, including "
             + "bid validation, Earnest Money Deposit (EMD) status tracking, "
             + "and live auction operations.";
    }

    public String buildVerificationWorkflows() {
        return "Built workflow enhancements across Angular forms and components "
             + "and Spring Boot REST controllers to support user verification "
             + "and approval processes.";
    }

    @Cacheable(value = "auctionLookupData")
    public String optimizeBiddingQueries() {
        return "Optimized high-frequency SQL queries, refined JPA mappings, and "
             + "cached lookup data in Redis to help reduce database load during "
             + "active bidding windows.";
    }
}`,
      gutterIcons: { 14: "spring" },
      vision: { 15: ["Key Project #1", "Haryana Shehri Vikas Pradhikaran"] }
    },

    "IdbiAuctionTenderPlatform.java": {
      id: "IdbiAuctionTenderPlatform.java",
      label: "IdbiAuctionTenderPlatform.java",
      icon: "spring",
      iconText: "S",
      lang: "Java 17",
      projectId: "idbi",
      breadcrumbs: ["jay-parmar-portfolio", "src", "main", "java", "dev.jayparmar", "projects", "IdbiAuctionTenderPlatform.java"],
      structure: [
        { kind: "a", name: "@Service", line: 15 },
        { kind: "c", name: "IdbiAuctionTenderPlatform", line: 16 },
        { kind: "m", name: "techStack()", line: 22 },
        { kind: "m", name: "developMicroservices()", line: 30 },
        { kind: "m", name: "integrateMessaging()", line: 37 },
        { kind: "m", name: "tuneDatabaseAndCiCd()", line: 45 }
      ],
      code: `package dev.jayparmar.projects;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import java.util.List;

/**
 * Key Project: IDBI e-Auction & e-Tender Platform
 *
 * Tech Stack: Java, Spring Boot, Microservices, OpenFeign, Apache Kafka,
 *             RabbitMQ, Spring Security, Oracle Database, Docker, GitLab CI/CD
 */
@Service
public class IdbiAuctionTenderPlatform {

    public static final String NAME = "IDBI e-Auction & e-Tender Platform";

    public List<String> techStack() {
        return List.of(
            "Java", "Spring Boot", "Microservices", "OpenFeign",
            "Apache Kafka", "RabbitMQ", "Spring Security",
            "Oracle Database", "Docker", "GitLab CI/CD"
        );
    }

    public String developMicroservices() {
        return "Developed and maintained independent Spring Boot microservices "
             + "supporting tender publishing, bid evaluation, and automated "
             + "draw processing.";
    }

    @KafkaListener(topics = "tender-notifications")
    public String integrateMessaging() {
        return "Integrated synchronous REST communication using OpenFeign and "
             + "RestTemplate, alongside asynchronous event messaging using "
             + "Kafka and RabbitMQ for notifications.";
    }

    public String tuneDatabaseAndCiCd() {
        return "Tuned Oracle SQL queries and database indexes while managing "
             + "Docker container builds and automated CI/CD deployment workflows.";
    }
}`,
      gutterIcons: { 13: "spring" },
      vision: { 14: ["Key Project #2", "Microservices · Kafka · RabbitMQ"] }
    },

    "TechnicalStack.java": {
      id: "TechnicalStack.java",
      label: "TechnicalStack.java",
      icon: "java",
      iconText: "C",
      lang: "Java 17",
      breadcrumbs: ["jay-parmar-portfolio", "src", "main", "java", "dev.jayparmar", "skills", "TechnicalStack.java"],
      structure: [
        { kind: "c", name: "TechnicalStack", line: 9 },
        { kind: "f", name: "PROGRAMMING", line: 11 },
        { kind: "f", name: "JAVA_BACKEND", line: 14 },
        { kind: "f", name: "SECURITY", line: 18 },
        { kind: "f", name: "MICROSERVICES_MESSAGING", line: 21 },
        { kind: "f", name: "DATABASES_CACHING", line: 25 },
        { kind: "f", name: "FRONTEND", line: 30 },
        { kind: "f", name: "TOOLS_DEVOPS", line: 33 }
      ],
      code: `package dev.jayparmar.skills;

import java.util.List;
import java.util.Map;

/**
 * Verified Technical Skills Matrix — Jay Parmar
 */
public final class TechnicalStack {

    public static final List<String> PROGRAMMING = List.of(
        "Java 8/17", "SQL", "JavaScript", "TypeScript"
    );

    public static final List<String> JAVA_BACKEND = List.of(
        "Spring Boot", "Spring MVC", "Spring Data JPA",
        "Hibernate", "JDBC", "RESTful APIs"
    );

    public static final List<String> SECURITY = List.of(
        "Spring Security", "JWT", "Role-Based Access Control (RBAC)"
    );

    public static final List<String> MICROSERVICES_MESSAGING = List.of(
        "Microservices", "OpenFeign", "WebClient",
        "RestTemplate", "Apache Kafka", "RabbitMQ"
    );

    public static final List<String> DATABASES_CACHING = List.of(
        "Oracle Database", "PostgreSQL", "MySQL", "Redis",
        "joins", "indexing", "subqueries", "query optimization"
    );

    public static final List<String> FRONTEND = List.of(
        "Angular", "HTML5", "CSS3"
    );

    public static final List<String> TOOLS_DEVOPS = List.of(
        "Git", "GitHub Actions", "GitLab CI/CD", "Docker",
        "Docker Compose", "Apache Tomcat", "Nginx", "IntelliJ IDEA", "Postman"
    );

    public static final Map<String, List<String>> PRIMARY_STACK = Map.of(
        "Backend", JAVA_BACKEND,
        "Security", SECURITY,
        "Messaging", MICROSERVICES_MESSAGING,
        "Data", DATABASES_CACHING,
        "Frontend", FRONTEND,
        "DevOps", TOOLS_DEVOPS
    );
}`,
      vision: { 9: ["7 skill categories", "Full-Stack Java"] }
    },

    "ContactController.java": {
      id: "ContactController.java",
      label: "ContactController.java",
      icon: "controller",
      iconText: "R",
      lang: "Java 17",
      breadcrumbs: ["jay-parmar-portfolio", "src", "main", "java", "dev.jayparmar", "contact", "ContactController.java"],
      hasHttpClient: true,
      structure: [
        { kind: "a", name: "@RestController", line: 10 },
        { kind: "c", name: "ContactController", line: 12 },
        { kind: "m", name: "getContactDetails()", line: 17 },
        { kind: "m", name: "sendMessage(MessageRequest)", line: 28 }
      ],
      code: `package dev.jayparmar.contact;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

/**
 * Interactive REST endpoints for reaching Jay Parmar.
 * Use the HTTP Client panel above to copy details or send a message!
 */
@RestController
@RequestMapping("/api/v1/contact")
public class ContactController {

    public static final String BASE_PATH = "/api/v1/contact";

    @GetMapping
    public ResponseEntity<Map<String, String>> getContactDetails() {
        return ResponseEntity.ok(Map.of(
            "name", "Jay Parmar",
            "phone", "+91-8401850452",
            "email", "pjay24982@gmail.com",
            "location", "Ahmedabad, Gujarat",
            "linkedin", "https://linkedin.com/in/whosthisjay",
            "github", "https://github.com/whosthisjay"
        ));
    }

    @PostMapping("/messages")
    public ResponseEntity<Map<String, String>> sendMessage(@RequestBody MessageRequest req) {
        return ResponseEntity.ok(Map.of(
            "status", "PREPARED",
            "recipient", "pjay24982@gmail.com",
            "note", "Opens your email client or copies payload cleanly."
        ));
    }
}`,
      gutterIcons: { 11: "spring" },
      vision: { 17: ["GET /api/v1/contact"], 29: ["POST /api/v1/contact/messages"] }
    },

    "application.yml": {
      id: "application.yml",
      label: "application.yml",
      icon: "yaml",
      iconText: "Y",
      lang: "YAML",
      breadcrumbs: ["jay-parmar-portfolio", "src", "main", "resources", "application.yml"],
      structure: [
        { kind: "f", name: "spring.application", line: 1 },
        { kind: "f", name: "server", line: 8 },
        { kind: "f", name: "portfolio.developer", line: 12 },
        { kind: "f", name: "caching.redis", line: 19 },
        { kind: "f", name: "messaging", line: 23 }
      ],
      code: `spring:
  application:
    name: jay-parmar-portfolio
  profiles:
    active: production
  jpa:
    open-in-view: false
    properties:
      hibernate.default_batch_fetch_size: 25  # Prevent N+1 fetch issues

server:
  port: 8080
  servlet:
    context-path: /

portfolio:
  developer: Jay Parmar
  role: Java Backend Developer | Java Full Stack Developer
  location: Ahmedabad, Gujarat
  java-versions: [8, 17]
  domains: [e-Tender, e-Auction, e-Governance]

caching:
  provider: redis
  strategy: frequently-accessed-master-and-lookup-data

messaging:
  sync: [OpenFeign, WebClient, RestTemplate]
  async: [Apache Kafka, RabbitMQ]`
    },

    "schema-highlights.sql": {
      id: "schema-highlights.sql",
      label: "schema-highlights.sql",
      icon: "sql",
      iconText: "Q",
      lang: "SQL",
      breadcrumbs: ["jay-parmar-portfolio", "src", "main", "resources", "schema-highlights.sql"],
      structure: [
        { kind: "s", name: "Composite Indexes", line: 5 },
        { kind: "s", name: "Active Auction Bids Query", line: 12 }
      ],
      code: `-- Query optimization patterns practiced across Oracle, PostgreSQL & MySQL
-- (Illustrative SQL structure representing resume experience; no proprietary schemas)

-- 1. Composite indexing for high-frequency auction & tender lookups
CREATE INDEX idx_auction_status_window
    ON auction_bids (auction_id, emd_status, created_at DESC);

CREATE INDEX idx_tender_eval_status
    ON tender_submissions (tender_id, verification_status);

-- 2. Join optimization & avoiding Hibernate N+1 fetches via fetch joins / projections
SELECT a.auction_id,
       a.property_code,
       b.bid_amount,
       b.emd_status
FROM auctions a
INNER JOIN auction_bids b ON b.auction_id = a.auction_id
WHERE a.status = 'LIVE'
  AND b.emd_status = 'VERIFIED'
ORDER BY b.bid_amount DESC;`
    },

    "skills.json": {
      id: "skills.json",
      label: "skills.json",
      icon: "json",
      iconText: "{}",
      lang: "JSON",
      breadcrumbs: ["jay-parmar-portfolio", "src", "main", "resources", "skills.json"],
      structure: [
        { kind: "f", name: "programming", line: 2 },
        { kind: "f", name: "javaBackend", line: 3 },
        { kind: "f", name: "security", line: 4 },
        { kind: "f", name: "microservicesMessaging", line: 5 },
        { kind: "f", name: "databasesCaching", line: 6 },
        { kind: "f", name: "frontend", line: 7 },
        { kind: "f", name: "toolsDevOps", line: 8 }
      ],
      code: `{
  "programming": ["Java 8/17", "SQL", "JavaScript", "TypeScript"],
  "javaBackend": ["Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate", "JDBC", "RESTful APIs"],
  "security": ["Spring Security", "JWT", "Role-Based Access Control (RBAC)"],
  "microservicesMessaging": ["Microservices", "OpenFeign", "WebClient", "RestTemplate", "Apache Kafka", "RabbitMQ"],
  "databasesCaching": ["Oracle Database", "PostgreSQL", "MySQL", "Redis", "joins", "indexing", "subqueries", "query optimization"],
  "frontend": ["Angular", "HTML5", "CSS3"],
  "toolsDevOps": ["Git", "GitHub Actions", "GitLab CI/CD", "Docker", "Docker Compose", "Apache Tomcat", "Nginx", "IntelliJ IDEA", "Postman"]
}`
    },

    "README.md": {
      id: "README.md",
      label: "README.md",
      icon: "md",
      iconText: "M",
      lang: "Markdown",
      breadcrumbs: ["jay-parmar-portfolio", "docs", "README.md"],
      hasMarkdownPreview: true,
      structure: [
        { kind: "c", name: "Professional Summary", line: 7 },
        { kind: "c", name: "Technical Skills", line: 11 },
        { kind: "c", name: "Professional Experience", line: 21 },
        { kind: "c", name: "Key Projects", line: 33 },
        { kind: "c", name: "Education", line: 49 }
      ],
      code: `# JAY PARMAR
**JAVA BACKEND DEVELOPER | JAVA FULL STACK DEVELOPER**
Ahmedabad, Gujarat | +91-8401850452 | pjay24982@gmail.com
LinkedIn: https://linkedin.com/in/whosthisjay
GitHub: https://github.com/whosthisjay

## Professional Summary
Java Developer with 1+ year of experience developing and maintaining enterprise applications in the e-Tender, e-Auction, and e-Governance domains. Skilled in Java 8/17, Spring Boot, Spring MVC, Spring Data JPA, Hibernate, REST APIs, SQL, and Angular. Hands-on experience with backend business logic, API integration, database query optimization, production debugging, and application security. Familiar with microservices, Redis, Kafka, RabbitMQ, Docker, and CI/CD workflows.

## Technical Skills
- **Programming:** Java 8/17, SQL, JavaScript, TypeScript
- **Java & Backend:** Spring Boot, Spring MVC, Spring Data JPA, Hibernate, JDBC, RESTful APIs
- **Security:** Spring Security, JWT, Role-Based Access Control (RBAC)
- **Microservices & Messaging:** Microservices, OpenFeign, WebClient, RestTemplate, Apache Kafka, RabbitMQ
- **Databases & Caching:** Oracle Database, PostgreSQL, MySQL, Redis; joins, indexing, subqueries, query optimization
- **Frontend:** Angular, HTML5, CSS3
- **Tools & DevOps:** Git, GitHub Actions, GitLab CI/CD, Docker, Docker Compose, Apache Tomcat, Nginx, IntelliJ IDEA, Postman

## Professional Experience
### Xomic Infotech Pvt. Ltd. | Java Full Stack Developer
*Ahmedabad, Gujarat | August 2025 – August 2026*
- Developed and maintained backend and full-stack modules for enterprise e-Tender, e-Auction, and Draw Management platforms using Java, Spring Boot, Spring Data JPA, Hibernate, and Angular.
- Designed and integrated RESTful APIs for bid submissions, tender workflows, and frontend-backend data exchange.
- Implemented JWT-based authentication and role-based access control (RBAC) using Spring Security to secure application endpoints.
- Improved database query efficiency through composite indexing, SQL join optimization, and resolution of Hibernate N+1 fetch issues.
- Used Redis caching for frequently accessed master data and Docker to containerize backend services for consistent deployments.
- Upgraded legacy Java, Spring Boot, and Angular dependencies; investigated production issues through server-log analysis, debugging, and root-cause analysis.

## Key Projects
### HSVP e-Auction Portal | Haryana Shehri Vikas Pradhikaran
*Tech Stack: Java, Spring Boot, Spring Data JPA, Hibernate, Angular, MySQL, PostgreSQL, Redis*
- Implemented and maintained property-auction workflows, including bid validation, Earnest Money Deposit (EMD) status tracking, and live auction operations.
- Built workflow enhancements across Angular forms and components and Spring Boot REST controllers to support user verification and approval processes.
- Optimized high-frequency SQL queries, refined JPA mappings, and cached lookup data in Redis to help reduce database load during active bidding windows.

### IDBI e-Auction & e-Tender Platform
*Tech Stack: Java, Spring Boot, Microservices, OpenFeign, Apache Kafka, RabbitMQ, Spring Security, Oracle Database, Docker, GitLab CI/CD*
- Developed and maintained independent Spring Boot microservices supporting tender publishing, bid evaluation, and automated draw processing.
- Integrated synchronous REST communication using OpenFeign and RestTemplate, alongside asynchronous event messaging using Kafka and RabbitMQ for notifications.
- Tuned Oracle SQL queries and database indexes while managing Docker container builds and automated CI/CD deployment workflows.

## Education
**Bachelor of Engineering in Computer Science** | Gandhinagar University, Ahmedabad, Gujarat
*2019 – 2023 | CGPA: 7.5/10*`
    },

    "ci-cd.yml": {
      id: "ci-cd.yml",
      label: "ci-cd.yml",
      icon: "yaml",
      iconText: "Y",
      lang: "YAML",
      breadcrumbs: ["jay-parmar-portfolio", ".github", "workflows", "ci-cd.yml"],
      structure: [
        { kind: "f", name: "jobs.build-and-test", line: 7 },
        { kind: "f", name: "jobs.docker-package", line: 20 }
      ],
      code: `name: Java Backend CI/CD Pipeline

on:
  push:
    branches: [ main ]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
      - name: Set up Java 17
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: '17'
      - name: Maven build & verify
        run: mvn clean verify

  docker-package:
    needs: build-and-test
    runs-on: ubuntu-latest
    steps:
      - name: Build Docker container
        run: docker build -t jay-parmar/portfolio:latest .
      # Also experienced with GitLab CI/CD, Docker Compose, Tomcat & Nginx`
    },

    "pom.xml": {
      id: "pom.xml",
      label: "pom.xml",
      icon: "xml",
      iconText: "M",
      lang: "XML",
      breadcrumbs: ["jay-parmar-portfolio", "pom.xml"],
      structure: [
        { kind: "c", name: "project", line: 1 },
        { kind: "f", name: "properties", line: 10 },
        { kind: "f", name: "dependencies", line: 15 }
      ],
      code: `<project xmlns="http://maven.apache.org/POM/4.0.0">
    <modelVersion>4.0.0</modelVersion>

    <groupId>dev.jayparmar</groupId>
    <artifactId>jay-parmar-portfolio</artifactId>
    <version>1.0.0</version>
    <name>Jay Parmar — Java Backend &amp; Full Stack Developer</name>

    <properties>
        <java.version>17</java.version>
        <java.supported>8, 17</java.supported>
        <location>Ahmedabad, Gujarat</location>
    </properties>

    <dependencies>
        <dependency>spring-boot-starter-web</dependency>
        <dependency>spring-boot-starter-data-jpa</dependency>
        <dependency>spring-boot-starter-security (JWT + RBAC)</dependency>
        <dependency>spring-cloud-starter-openfeign</dependency>
        <dependency>spring-kafka &amp; spring-boot-starter-amqp</dependency>
        <dependency>spring-boot-starter-data-redis</dependency>
        <dependency>ojdbc / postgresql / mysql-connector-j</dependency>
    </dependencies>
</project>`
    }
  }
};
