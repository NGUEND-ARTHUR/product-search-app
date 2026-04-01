$ErrorActionPreference = "Stop"

$baseUrl = "http://localhost:3000"
$username = "user_$(Get-Date -Format 'yyyyMMddHHmmss')"
$password = "Secret123!"

Write-Host "Starting stack..."
docker compose up -d --build

Write-Host "Waiting for app to become available..."
$maxAttempts = 30
for ($i = 1; $i -le $maxAttempts; $i++) {
  try {
    Invoke-WebRequest -Uri "$baseUrl/login" -Method Get -UseBasicParsing | Out-Null
    break
  } catch {
    if ($i -eq $maxAttempts) {
      throw "App did not become ready in time."
    }
    Start-Sleep -Seconds 2
  }
}

Write-Host "Signup test user: $username"
$signupBody = "username=$username&password=$password"
Invoke-WebRequest -Uri "$baseUrl/signup" -Method Post -Body $signupBody -ContentType "application/x-www-form-urlencoded" -WebSession (New-Object Microsoft.PowerShell.Commands.WebRequestSession) -UseBasicParsing | Out-Null

Write-Host "Login test user"
$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
Invoke-WebRequest -Uri "$baseUrl/login" -Method Post -Body $signupBody -ContentType "application/x-www-form-urlencoded" -WebSession $session -UseBasicParsing | Out-Null

Write-Host "Search test"
$searchResponse = Invoke-WebRequest -Uri "$baseUrl/search" -Method Post -Body "keyword=USB" -ContentType "application/x-www-form-urlencoded" -WebSession $session -UseBasicParsing
if ($searchResponse.Content -notmatch "USB") {
  throw "Search response does not contain expected keyword."
}

Write-Host "Restarting containers to verify persistence..."
docker compose down
docker compose up -d

Write-Host "Waiting for app after restart..."
for ($i = 1; $i -le $maxAttempts; $i++) {
  try {
    Invoke-WebRequest -Uri "$baseUrl/login" -Method Get -UseBasicParsing | Out-Null
    break
  } catch {
    if ($i -eq $maxAttempts) {
      throw "App did not become ready after restart."
    }
    Start-Sleep -Seconds 2
  }
}

$sessionAfterRestart = New-Object Microsoft.PowerShell.Commands.WebRequestSession
Invoke-WebRequest -Uri "$baseUrl/login" -Method Post -Body $signupBody -ContentType "application/x-www-form-urlencoded" -WebSession $sessionAfterRestart -UseBasicParsing | Out-Null

Write-Host "Persistence check passed: user can still login after restart."
Write-Host "All checks passed."
