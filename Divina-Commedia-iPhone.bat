@echo off
rem Rende l'app raggiungibile dal tuo iPhone con Tailscale, solo dentro la tua rete privata.
rem Prima avvia Divina Commedia e lasciala aperta. Porta 8443: la 443 e' del Motore V8.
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
"%TS%" serve status | findstr /c:":8443" >nul
if not errorlevel 1 (
  "%TS%" serve status | findstr /c:"127.0.0.1:8100" >nul
  if errorlevel 1 (
    echo La porta 8443 e' gia' usata da un'altra app: non cambio nulla.
    "%TS%" serve status
    goto fine
  )
)
"%TS%" serve --bg --https=8443 8100
if errorlevel 1 (
  echo.
  echo Il comando non e' riuscito. Se qui sopra compare un indirizzo, aprilo nel browser e abilita HTTPS, poi riprova.
  goto fine
)
echo.
echo Apri sull'iPhone, in Safari, l'indirizzo https che finisce con .ts.net:8443
"%TS%" serve status
echo.
echo Per togliere l'accesso: tailscale serve --https=8443 off
:fine
pause
