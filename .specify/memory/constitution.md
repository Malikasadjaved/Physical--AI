<!-- Sync Impact Report -->
<!--
Version change: 0.0.0 → 1.0.0
Modified principles: None (new principles added)
Added sections: Scope and Exclusion, Key Stakeholders and Responsibilities, Core Deliverables and Technologies, Success Metrics
Removed sections: None
Templates requiring updates:
- .specify/templates/plan-template.md: ⚠ pending (check "Constitution Check" alignment)
- .specify/templates/spec-template.md: ⚠ pending (check scope/requirements alignment)
- .specify/templates/tasks-template.md: ⚠ pending (check task categorization alignment)
- .specify/templates/commands/*.md: ⚠ pending (verify no outdated references)
- README.md, docs/quickstart.md, agent-specific guidance files: ⚠ pending (update references to principles changed)
Follow-up TODOs:
- TODO(RATIFICATION_DATE): If this is not the initial ratification, verify the actual ratification date.
-->
# The Autonomous Humanoid: A Textbook for Physical AI and Humanoid Robotics Constitution

## Project Name and Vision

**Project Name**: The Autonomous Humanoid: A Textbook for Physical AI and Humanoid Robotics

**Vision**: To create an interactive, open-source textbook hosted on GitHub Pages, utilizing Docusaurus, that serves as a comprehensive educational resource in Physical AI and Humanoid Robotics. This project aims to bridge theoretical knowledge with practical application through high-fidelity simulations and advanced AI agent integration, empowering learners and fostering community collaboration in the field.

## Scope and Exclusion

### In Scope

*   **Core Textbook Content**: Four modules covering:
    *   **Module 1: The Robotic Nervous System (ROS 2)**: Middleware for robot control, including ROS 2 Nodes, Topics, Services, Bridging Python Agents to ROS controllers ($rclpy$), and URDF for humanoids.
    *   **Module 2: The Digital Twin (Gazebo & Unity)**: Physics simulation, environment building, gravity, collision simulation in Gazebo, High-fidelity rendering, Human-Robot Interaction in Unity, and simulating sensors (LiDAR, Depth Cameras, IMUs).
    *   **Module 3: The AI-Robot Brain (NVIDIA Isaac™)**: Advanced perception and training, including NVIDIA Isaac Sim (Photorealistic simulation, Synthetic Data), Isaac ROS (Hardware-accelerated VSLAM, Navigation), and Nav2 (Path planning for bipedal movement).
    *   **Module 4: Vision-Language-Action (VLA)**: Convergence of LLMs and Robotics, including Voice-to-Action (OpenAI Whisper), Cognitive Planning (LLMs to translate natural language into ROS 2 actions), and a Capstone Project (Autonomous Humanoid from voice command to manipulation).
*   **Key Software and Platform Requirements (Interactive Features)**:
    *   **Integrated RAG Chatbot**: Functionality to answer user questions about book content, including based *only* on user-selected text.
        *   **Technology Stack**: OpenAI Agents/ChatKit SDKs, FastAPI, Neon Serverless Postgres, Qdrant Cloud (Free Tier).
    *   **User Authentication and Personalization**:
        *   **Authentication**: Sign-up/Sign-in using Better-Auth (`https://www.better-auth.com/`).
        *   **On-boarding Data**: Collect user software and hardware background during sign-up.
        *   **Personalization**: Allow logged-in users to personalize content in any chapter.
    *   **Localization/Translation**: Allow logged-in users to translate chapter content into Urdu.
    *   **Reusable Intelligence/Agents**: Utilization of Claude Code Sub-agents and Agent Skills for content generation and interactive features.

### Out of Scope

*   Commercialization of the textbook or its components in this phase.
*   Development of new robotics hardware.
*   Support for operating systems other than those explicitly required by the core technologies (e.g., ROS 2, NVIDIA Isaac Sim).

## Key Stakeholders and Responsibilities

*   **Content Creator**: Responsible for authoring, curating, and updating the textbook content, ensuring accuracy and pedagogical effectiveness.
*   **Lead Developer**: Responsible for the overall software architecture, implementation of interactive features, and technical oversight of the development team.
*   **LLM/Agent Specialist**: Responsible for designing, implementing, and optimizing the RAG chatbot, personalization features, localization, and integrating Claude Code Sub-agents and Agent Skills.
*   **Project Manager**: Responsible for project planning, resource allocation, timeline management, stakeholder communication, and ensuring adherence to the project constitution.

## Guiding Principles (Project Philosophy)

### Open-Source First

The project prioritizes an open-source model for all content, code, and resources. This principle fosters community collaboration, ensures free and equitable access to knowledge, and promotes transparency in development. All contributions must adhere to the chosen open-source license.

### Spec-Driven Methodology

All development will adhere to a rigorous Spec-Driven Development (SDD) approach. This mandates that clear requirements are defined, detailed plans are architected, and structured tasks are outlined and agreed upon before any implementation begins. This ensures alignment, reduces rework, and maintains high quality.

### Accessibility

The textbook and all its interactive features must be designed and implemented with accessibility as a core consideration. This includes accommodating users with diverse software and hardware backgrounds, as identified through user onboarding, and ensuring content is consumable by a broad audience.

### High-Fidelity Simulation

Emphasize realistic and high-fidelity simulations for all robotics content. This principle guides the selection and utilization of simulation tools like Gazebo, Unity, and NVIDIA Isaac Sim to accurately represent physical AI concepts, providing learners with practical and immersive experiences.

### Reusable Intelligence

The project will proactively create and leverage reusable intelligence through Claude Code Sub-agents and Agent Skills. This approach aims to streamline content generation, enhance interactive features, and promote efficiency and consistency across the entire project lifecycle.

## Core Deliverables and Technologies

*   **Interactive Open-Source Textbook**: Hosted on GitHub Pages, built using Docusaurus.
*   **Module 1: The Robotic Nervous System (ROS 2)**
    *   ROS 2 (Nodes, Topics, Services)
    *   $rclpy$ (Python Agents to ROS controllers)
    *   URDF (Unified Robot Description Format)
*   **Module 2: The Digital Twin (Gazebo & Unity)**
    *   Gazebo (Physics, gravity, collision simulation)
    *   Unity (High-fidelity rendering, Human-Robot Interaction, Sensor simulation: LiDAR, Depth Cameras, IMUs)
*   **Module 3: The AI-Robot Brain (NVIDIA Isaac™)**
    *   NVIDIA Isaac Sim (Photorealistic simulation, Synthetic Data)
    *   Isaac ROS (Hardware-accelerated VSLAM, Navigation)
    *   Nav2 (Path planning for bipedal movement)
*   **Module 4: Vision-Language-Action (VLA)**
    *   OpenAI Whisper (Voice-to-Action)
    *   LLMs for Cognitive Planning (Natural language to ROS 2 actions)
    *   Capstone Project (Autonomous Humanoid: voice command to manipulation)
*   **Integrated RAG Chatbot**
    *   OpenAI Agents/ChatKit SDKs
    *   FastAPI
    *   Neon Serverless Postgres
    *   Qdrant Cloud (Free Tier)
*   **User Authentication and Personalization**
    *   Better-Auth (`https://www.better-auth.com/`) for Sign-up/Sign-in
    *   User onboarding data collection (software/hardware background)
*   **Localization/Translation**
    *   Feature for translating chapter content into Urdu.
*   **Reusable Intelligence/Agents**
    *   Claude Code Sub-agents
    *   Agent Skills

## Success Metrics

*   Successful deployment of the interactive open-source textbook to GitHub Pages.
*   Fully functional Integrated RAG Chatbot, capable of accurately answering questions based on book content and user-selected text.
*   Complete implementation of user authentication via Better-Auth and personalized content features for logged-in users.
*   Working localization/translation feature, enabling users to translate chapter content into Urdu.
*   All four textbook modules developed, reviewed, and integrated into the Docusaurus platform.
*   Successful integration and utilization of Claude Code Sub-agents and Agent Skills for content generation and interactive features.

## Governance

This Constitution serves as the foundational document for "The Autonomous Humanoid" project, superseding all other project-specific practices and agreements.

*   **Amendment Procedure**: Any amendments to this Constitution require a documented proposal, review by all key stakeholders, and unanimous approval. Approved amendments must include a clear rationale for changes and, where applicable, a migration plan for affected project artifacts.
*   **Versioning Policy**: The Constitution version will follow semantic versioning (MAJOR.MINOR.PATCH).
    *   MAJOR version increments for backward-incompatible changes, removals, or fundamental redefinitions of governance or principles.
    *   MINOR version increments for additions of new principles, sections, or material expansions of guidance.
    *   PATCH version increments for clarifications, wording refinements, or typo corrections that do not alter the semantic meaning.
*   **Compliance Review**: All Pull Requests (PRs) and code reviews must explicitly verify compliance with the principles and guidelines outlined in this Constitution.
*   **Complexity Justification**: Any introduction of significant architectural or implementation complexity must be explicitly justified against the project's guiding principles, particularly "Simplicity" (if applicable).
*   **Runtime Guidance**: The `.specify/memory/constitution.md` file serves as the definitive source for runtime development guidance.

**Version**: 1.0.0 | **Ratified**: 2025-11-29 | **Last Amended**: 2025-11-29
