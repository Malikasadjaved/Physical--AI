@echo off
echo Removing authentication-related files...

REM Remove auth configuration files
del "D:\new project\copy\Hackathone_Book\apps\textbook\src\lib\auth.js" 2>nul
del "D:\new project\copy\Hackathone_Book\apps\textbook\server.js" 2>nul
del "D:\new project\copy\Hackathone_Book\apps\textbook\src\lib\auth-client.js" 2>nul
del "D:\new project\copy\Hackathone_Book\apps\textbook\plugins\better-auth-plugin.js" 2>nul

REM Remove auth pages
del "D:\new project\copy\Hackathone_Book\apps\textbook\src\pages\login.tsx" 2>nul
del "D:\new project\copy\Hackathone_Book\apps\textbook\src\pages\signup.js" 2>nul
del "D:\new project\copy\Hackathone_Book\apps\textbook\src\pages\signin.js" 2>nul
del "D:\new project\copy\Hackathone_Book\apps\textbook\src\pages\dashboard.js" 2>nul
del "D:\new project\copy\Hackathone_Book\apps\textbook\src\pages\auth.module.css" 2>nul

REM Remove auth components
del "D:\new project\copy\Hackathone_Book\apps\textbook\src\components\auth\Signup.js" 2>nul
del "D:\new project\copy\Hackathone_Book\apps\textbook\src\components\auth\Login.js" 2>nul
del "D:\new project\copy\Hackathone_Book\apps\textbook\src\components\LoginForm.tsx" 2>nul

REM Remove auth services
del "D:\new project\copy\Hackathone_Book\apps\textbook\src\services\auth.js" 2>nul
del "D:\new project\copy\Hackathone_Book\apps\textbook\src\services\authContext.js" 2>nul
del "D:\new project\copy\Hackathone_Book\apps\textbook\src\components\common\ProtectedRoute.js" 2>nul

REM Remove auth database file
del "D:\new project\copy\Hackathone_Book\apps\textbook\auth.db" 2>nul

echo Authentication-related files have been removed.