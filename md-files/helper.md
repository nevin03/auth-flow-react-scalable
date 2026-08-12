current architeture tree is ------------------------------------------------>

auth-flow/
├── .gitignore
├── .oxlintrc.json
├── package.json
├── package-lock.json
├── README.md
├── index.html
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── App.css
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── assets/
    └── app/
        ├── api/
        ├── auth/
        │   ├── AuthProvider.jsx
        │   ├── auth.js
        │   └── axios.js
        ├── components/
        │   └── ProtectedRoute.jsx
        ├── pages/
        │   └── Login.jsx
        └── routes/
            └── routes.jsx


High end large feature based applications architecture  ------------------------------------>


src/
├── app/
│   ├── providers/
│   │   ├── QueryProvider.tsx
│   │   ├── AuthProvider.tsx
│   │   └── AppProviders.tsx
│   │
│   ├── router/
│   │   ├── AppRouter.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── PermissionRoute.tsx
│   │
│   └── config/
│       └── env.ts
│
├── features/
│   ├── auth/
│   │   ├── api/
│   │   │   ├── login.ts
│   │   │   ├── logout.ts
│   │   │   └── getMe.ts
│   │   │
│   │   ├── components/
│   │   ├── hooks/
│   │   │   └── useAuth.ts
│   │   │
│   │   ├── AuthProvider.tsx
│   │   └── types.ts
│   │
│   ├── users/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── types.ts
│   │
│   ├── assignments/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── types.ts
│   │
│   ├── questions/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── pages/
│   │
│   └── logs/
│       ├── api/
│       ├── components/
│       ├── hooks/
│       └── pages/
│
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Modal.tsx
│   │   ├── Input.tsx
│   │   └── Table.tsx
│   │
│   └── layout/
│       ├── Sidebar.tsx
│       ├── Header.tsx
│       └── DashboardLayout.tsx
│
├── lib/
│   ├── axios.ts
│   └── queryClient.ts
│
├── types/
│   └── common.ts
│
├── assets/
│
├── App.tsx
└── main.tsx



example feature ----------------------------------------------------------------------->

src/
│
├── app/
│   ├── providers/
│   │   ├── AuthProvider.tsx
│   │   ├── QueryProvider.tsx
│   │   └── AppProviders.tsx
│   │
│   ├── router/
│   │   ├── AppRouter.tsx
│   │   └── ProtectedRoute.tsx
│   │
│   └── config/
│       └── env.ts
│
├── features/
│   │
│   ├── assignments/
│   │   ├── api/
│   │   │   ├── getAssignments.ts
│   │   │   ├── getAssignment.ts
│   │   │   └── createAssignment.ts
│   │   │
│   │   ├── components/
│   │   │   ├── AssignmentCard.tsx
│   │   │   ├── AssignmentList.tsx
│   │   │   └── AssignmentForm.tsx
│   │   │
│   │   ├── hooks/
│   │   │   ├── useAssignments.ts
│   │   │   └── useCreateAssignment.ts
│   │   │
│   │   ├── pages/
│   │   │   ├── AssignmentsPage.tsx
│   │   │   └── AssignmentDetailsPage.tsx
│   │   │
│   │   ├── types.ts
│   │   └── index.ts
│   │
│   └── users/
│       ├── api/
│       │   ├── getUsers.ts
│       │   ├── getUser.ts
│       │   └── updateUser.ts
│       │
│       ├── components/
│       │   ├── UserTable.tsx
│       │   ├── UserCard.tsx
│       │   └── UserForm.tsx
│       │
│       ├── hooks/
│       │   ├── useUsers.ts
│       │   └── useUpdateUser.ts
│       │
│       ├── pages/
│       │   ├── UsersPage.tsx
│       │   └── UserDetailsPage.tsx
│       │
│       ├── types.ts
│       └── index.ts
│
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── Table.tsx
│   │
│   └── layout/
│       ├── Sidebar.tsx
│       ├── Header.tsx
│       └── DashboardLayout.tsx
│
├── lib/
│   ├── axios.ts
│   └── queryClient.ts
│
├── types/
│   └── common.ts
│
├── App.tsx
└── main.tsx


core idea ----------------------------------------------->

features/
│
├── assignments/
│   ├── API
│   ├── components
│   ├── hooks
│   ├── pages
│   └── types
│
└── users/
    ├── API
    ├── components
    ├── hooks
    ├── pages
    └── types