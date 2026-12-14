@echo off
rem Create / search / delete customer groups.  Usage: crud.bat [users 1-3] [loops 1-20]     default: 1 3
setlocal
set "USERS=%~1"
set "LOOPS=%~2"
if "%USERS%"=="" set "USERS=1"
if "%LOOPS%"=="" set "LOOPS=3"
rem This test writes data on the server, so the size is capped on purpose
if %USERS% GTR 3 (echo Max 3 users for the write test & exit /b 1)
if %LOOPS% GTR 20 (echo Max 20 loops for the write test & exit /b 1)
node "%~dp0build-load-test.js" crud || exit /b 1
call "%~dp0jmeter-run.bat" sallamat-crud.jmx crud-u%USERS% "users=%USERS%" "loops=%LOOPS%" "rampup=5"
