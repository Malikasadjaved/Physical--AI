# Tasks: Implement better-auth signup/signin and restrict chatbot access

**Input**: Design documents from `/specs/001-better-auth-chatbot/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The feature specification does not explicitly request test tasks, but foundational tests are included for critical components.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `apps/chatbot_backend/src/` (backend), `apps/textbook/src/` (frontend)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Configure `.env` file for backend in `apps/chatbot_backend/.env`
- [ ] T002 Configure `.env` file for frontend in `apps/textbook/.env`
- [ ] T003 Install Python dependencies for backend in `apps/chatbot_backend/requirements.txt`
- [ ] T004 Install Node.js dependencies for frontend in `apps/textbook/package.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T005 Create `auth` directory in `apps/chatbot_backend/src/auth/`
- [ ] T006 [P] Implement JWT utility functions (encode, decode, verify) in `apps/chatbot_backend/src/auth/jwt.py`
- [ ] T007 [P] Define `User` Pydantic model in `apps/chatbot_backend/src/auth/models.py`
- [ ] T008 [P] Implement `BetterAuthService` for external calls to "better-auth" in `apps/chatbot_backend/src/auth/service.py`
- [ ] T009 Implement `get_current_user` dependency for FastAPI authentication in `apps/chatbot_backend/src/auth/dependencies.py`
- [ ] T010 Configure CORS middleware in `apps/chatbot_backend/src/main.py`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - User Signup/Signin (Priority: P1) 🎯 MVP

**Goal**: Enable users to sign up and sign in using the "better-auth" service.

**Independent Test**: Simulate user signup/signin via frontend, verify successful authentication and token receipt.

### Implementation for User Story 1

- [ ] T011 [P] [US1] Implement `signup` endpoint (`POST /auth/signup`) in `apps/chatbot_backend/src/api/auth.py`
- [ ] T012 [P] [US1] Implement `signin` endpoint (`POST /auth/signin`) in `apps/chatbot_backend/src/api/auth.py`
- [ ] T013 [P] [US1] Implement `refresh` token endpoint (`POST /auth/refresh`) in `apps/chatbot_backend/src/api/auth.py`
- [ ] T014 [P] [US1] Implement `logout` endpoint (`POST /auth/logout`) in `apps/chatbot_backend/src/api/auth.py`
- [ ] T015 [P] [US1] Create `AuthContext` and `AuthProvider` for frontend in `apps/textbook/src/services/authContext.js`
- [ ] T016 [P] [US1] Create `Login` and `Signup` components in `apps/textbook/src/components/auth/`
- [ ] T017 [US1] Create `LoginPage` and `SignupPage` in `apps/textbook/src/pages/auth/`
- [ ] T018 [US1] Implement authentication flow in frontend (handle token storage, redirection) in `apps/textbook/src/services/auth.js`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Authenticated Chatbot Access (Priority: P1)

**Goal**: Allow only signed-in users to access and interact with the chatbot.

**Independent Test**: Sign in, navigate to chatbot, send message, verify response.

### Implementation for User Story 2

- [ ] T019 [US2] Apply authentication middleware to `POST /chatbot/interact` in `apps/chatbot_backend/src/api/chatbot.py`
- [ ] T020 [P] [US2] Create `ProtectedRoute` component for frontend in `apps/textbook/src/components/common/ProtectedRoute.js`
- [ ] T021 [US2] Wrap chatbot routes with `ProtectedRoute` in `apps/textbook/src/App.js` (or relevant routing file)
- [ ] T022 [US2] Update chatbot frontend API client to include `Authorization` header in `apps/textbook/src/services/chatbotApi.js`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Restricted Chatbot Access (Priority: P2)

**Goal**: Prevent unauthenticated users from accessing the chatbot and redirect them to sign-in.

**Independent Test**: Attempt to access chatbot while logged out, verify redirection. Attempt to call chatbot API without token, verify 401 error.

### Implementation for User Story 3

- [ ] T023 [US3] Implement redirection logic for unauthenticated access in `apps/chatbot_backend/src/auth/dependencies.py` and `apps/textbook/src/pages/auth/LoginPage.js`
- [ ] T024 [US3] Enhance error handling for `401 Unauthorized` and `403 Forbidden` responses in `apps/chatbot_backend/src/main.py`

**Checkpoint**: All user stories should now be independently functional

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T025 Review and refine `requirements.txt` and `package.json` dependencies
- [ ] T026 Implement comprehensive error logging for authentication flows in `apps/chatbot_backend/src/main.py`
- [ ] T027 [P] Additional unit tests for `JWT` utilities in `apps/chatbot_backend/tests/unit/test_jwt.py`
- [ ] T028 [P] Additional integration tests for authentication endpoints in `apps/chatbot_backend/tests/integration/test_auth_api.py`
- [ ] T029 [P] Add end-to-end tests for frontend authentication flow
- [ ] T030 Update `CLAUDE.md` with instructions on how to run tests
- [ ] T031 Update the quickstart guide to reflect final implementation details

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tasks for a user story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all models and components for User Story 1 together:
Task: "Create AuthContext and AuthProvider for frontend in apps/textbook/src/services/authContext.js"
Task: "Create Login and Signup components in apps/textbook/src/components/auth/"
Task: "Implement signup endpoint (POST /auth/signup) in apps/chatbot_backend/src/api/auth.py"
Task: "Implement signin endpoint (POST /auth/signin) in apps/chatbot_backend/src/api/auth.py"
Task: "Implement refresh token endpoint (POST /auth/refresh) in apps/chatbot_backend/src/api/auth.py"
Task: "Implement logout endpoint (POST /auth/logout) in apps/chatbot_backend/src/api/auth.py"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
