@echo off
cd /d "%~dp0.."
echo Starting CodeSheriff portfolio...
echo.
echo Keep this window open while viewing the site.
echo Open http://localhost:3000 in your browser.
echo.
npm.cmd run dev -- --port 3000
