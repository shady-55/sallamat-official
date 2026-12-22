@echo off
rem Internal helper: jmeter-run.bat <plan> <results-name> <jmeter -J options...>
setlocal
set "PLAN=%~1"
set "NAME=%~2"
if not defined JMETER set "JMETER=%USERPROFILE%\Downloads\apache-jmeter-5.6.3\apache-jmeter-5.6.3\bin\jmeter.bat"
if not exist "%JMETER%" (echo JMeter not found: %JMETER% & exit /b 1)
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd-HHmmss"') do set "STAMP=%%i"
set "OUT=%~dp0results\%STAMP%-%NAME%"
mkdir "%OUT%"
call "%JMETER%" -n -t "%~dp0%PLAN%" -J%~3 -J%~4 -J%~5 %JMETER_EXTRA% -l "%OUT%\data.jtl" -j "%OUT%\jmeter.log" -e -o "%OUT%\report"
echo.
echo Results folder: %OUT%
set "RC=0"
rem Thresholds: errors / p95 (performance\check-results.js) – NO_CHECK=1 to skip
if not defined NO_CHECK (node "%~dp0check-results.js" "%OUT%" || set "RC=1")
if exist "%OUT%\report\index.html" if not defined NO_OPEN start "" "%OUT%\report\index.html"
exit /b %RC%
