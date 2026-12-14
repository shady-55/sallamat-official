@echo off
rem Login under load.  Usage: login.bat [users] [rampup-seconds]     default: 3 60
setlocal
set "USERS=%~1"
set "RAMP=%~2"
if "%USERS%"=="" set "USERS=3"
if "%RAMP%"=="" set "RAMP=60"
node "%~dp0build-load-test.js" login || exit /b 1
call "%~dp0jmeter-run.bat" sallamat-login.jmx login-u%USERS% "users=%USERS%" "rampup=%RAMP%" "loops=1"
