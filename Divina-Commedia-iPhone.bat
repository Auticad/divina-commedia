@echo off
rem Rende l'app raggiungibile dal tuo iPhone con Tailscale, solo dentro la tua rete privata.
rem Prima avvia Divina Commedia e lasciala aperta. Porta 8444: la 8443 e' del Motore V8, la 8445 del Boeing 777.
setlocal
set "TS=tailscale"
where tailscale >nul 2>nul || set "TS=%ProgramFiles%\Tailscale\tailscale.exe"
"%TS%" version >nul 2>nul
if errorlevel 1 (
  echo Tailscale non e' installato su questo PC. Scaricalo da https://tailscale.com/download
  goto fine
)
curl -s -o nul http://127.0.0.1:8100/
if errorlevel 1 (
  echo L'app non risponde. Avvia Divina Commedia, lasciala aperta e rilancia questo file.
  goto fine
)
"%TS%" serve status | findstr /c:":8444" >nul
if not errorlevel 1 (
  "%TS%" serve status | findstr /c:"127.0.0.1:8100" >nul
  if errorlevel 1 (
    echo La porta 8444 e' gia' usata da un'altra app: non cambio nulla.
    "%TS%" serve status
    goto fine
  )
)
"%TS%" serve --bg --https=8444 8100
if errorlevel 1 (
  echo.
  echo Il comando non e' riuscito. Se qui sopra compare un indirizzo, aprilo nel browser e abilita HTTPS, poi riprova.
  goto fine
)
echo.
echo Apri sull'iPhone, in Safari, l'indirizzo https che finisce con .ts.net:8444
"%TS%" serve status
echo.
echo Per togliere l'accesso: tailscale serve --https=8444 off
:fine
pause
