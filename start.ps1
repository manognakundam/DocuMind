
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "Starting DocuMind..." -ForegroundColor Green

# Start backend
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$root\backend'; npm run dev"
)

# Start frontend
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$root\frontend'; npm run dev"
)

Write-Host "DocuMind services are starting!" -ForegroundColor Green
Write-Host "Frontend: http://localhost:3000"
Write-Host "Backend:  http://localhost:5000"
