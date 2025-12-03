---
id: 1
title: Drafting the Autonomous Humanoid Project Constitution
stage: constitution
date: 2025-11-29
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: unknown
command: /sp.constitution
labels: ["project-constitution", "architecture", "project-management"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
- .specify/memory/constitution.md
tests:

---

## Prompt

Please act as the **Chief Architect and Project Manager** for a complex, multi-faceted educational and software development project. Your task is to draft a comprehensive **Project Constitution** document for the development of an open-source textbook titled **"The Autonomous Humanoid: A Textbook for Physical AI and Humanoid Robotics."**

The Project Constitution must establish the core **Vision, Scope, Key Stakeholders, Guiding Principles, and Success Metrics** for the project.

### Project Overview and Deliverables

The primary deliverable is an interactive, open-source textbook hosted on **GitHub Pages**, built using **Docusaurus**, covering four key modules in Physical AI and Humanoid Robotics.

**A. Core Textbook Content (Four Modules):**

| Module | Focus | Key Topics |
| :--- | :--- | :--- |
| **Module 1: The Robotic Nervous System (ROS 2)** | Middleware for robot control. | ROS 2 Nodes, Topics, and Services; Bridging Python Agents to ROS controllers ($rclpy$); URDF (Unified Robot Description Format) for humanoids. |
| **Module 2: The Digital Twin (Gazebo & Unity)** | Physics simulation and environment building. | Physics, gravity, and collision simulation in Gazebo; High-fidelity rendering and Human-Robot Interaction in Unity; Simulating sensors (LiDAR, Depth Cameras, IMUs). |
| **Module 3: The AI-Robot Brain (NVIDIA Isaac™)** | Advanced perception and training. | NVIDIA Isaac Sim (Photorealistic simulation, Synthetic Data); Isaac ROS (Hardware-accelerated VSLAM, Navigation); Nav2 (Path planning for bipedal movement). |
| **Module 4: Vision-Language-Action (VLA)** | Convergence of LLMs and Robotics. | Voice-to-Action (OpenAI Whisper); Cognitive Planning (LLMs to translate natural language into ROS 2 actions); Capstone Project (Autonomous Humanoid from voice command to manipulation). |

**B. Key Software and Platform Requirements (Interactive Features):**

1.  **Integrated RAG Chatbot:**
    *   **Functionality:** Answer user questions about the book content, including answering questions based *only* on user-selected text.
    *   **Technology Stack:** OpenAI Agents/ChatKit SDKs, FastAPI, Neon Serverless Postgres, Qdrant Cloud (Free Tier).

2.  **User Authentication and Personalization:**
    *   **Authentication:** Implement Sign-up/Sign-in using **Better-Auth** (`https://www.better-auth.com/`).
    *   **On-boarding Data:** Ask users about their **software and hardware background** during sign-up.
    *   **Personalization:** Allow the logged-in user to **personalize content** in any chapter via a dedicated button.

3.  **Localization/Translation:**
    *   Allow the logged-in user to **translate chapter content into Urdu** via a dedicated button.

4.  **Reusable Intelligence/Agents:**
    *   The project will create and utilize **reusable intelligence** through **Claude Code Sub-agents** and **Agent Skills** to support both content generation and interactive features.

### Required Sections for the Constitution

Generate the Constitution using the following sections, ensuring all provided requirements are explicitly addressed:

1.  **Project Name and Vision**
    *   *State the core purpose and long-term impact.*
2.  **Scope and Exclusion**
    *   *Define what is **in** scope (the deliverables) and what is explicitly **out** of scope (e.g., commercialization in this phase).*
3.  **Key Stakeholders and Responsibilities**
    *   *Define the core roles (e.g., Content Creator, Lead Developer, LLM/Agent Specialist, Project Manager).*
4.  **Guiding Principles (Project Philosophy)**
    *   *Establish the core tenets, such as "Open-Source First," "Spec-Driven Methodology," "Accessibility," and "High-Fidelity Simulation."*
5.  **Core Deliverables and Technologies**
    *   *A structured list detailing the textbook modules and all required software components, including the authentication system, RAG stack, and LLM Agent tools.*
6.  **Success Metrics**
    *   *Define objective criteria for project completion and success (e.g., successful deployment, functional RAG chatbot, working personalization/translation features).*

## Response snapshot

The Project Constitution document for "The Autonomous Humanoid: A Textbook for Physical AI and Humanoid Robotics" has been drafted and saved to `.specify/memory/constitution.md`. It includes sections for Project Name and Vision, Scope and Exclusion, Key Stakeholders and Responsibilities, Guiding Principles, Core Deliverables and Technologies, and Success Metrics, as per the user's requirements. The document is version 1.0.0.

## Outcome

- ✅ Impact: The project constitution has been drafted and saved, providing a foundational document for the project.
- 🧪 Tests: N/A
- 📁 Files: One file modified: `.specify/memory/constitution.md`
- 🔁 Next prompts: Manual follow-up required to update dependent templates (plan, spec, tasks, command files, and general guidance docs). Suggested commit message for the constitution update.
- 🧠 Reflection: Initial drafting of project constitution completed successfully. The document now outlines the core vision, scope, stakeholders, principles, deliverables, and success metrics. The next steps involve propagating these changes across other project artifacts.

## Evaluation notes (flywheel)

- Failure modes observed: Shell script for PHR creation failed due to pathing/execution issue. Agent-native PHR creation was used as a fallback.
- Graders run and results (PASS/FAIL): null
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): null
