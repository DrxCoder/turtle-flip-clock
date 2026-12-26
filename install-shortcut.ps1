param(
    [string]$AppDir = $PSScriptRoot
)

$AppDir = $AppDir.TrimEnd('\')
$ws = New-Object -ComObject WScript.Shell
$desktop = [Environment]::GetFolderPath('Desktop')
$shortcutPath = Join-Path $desktop 'Turtle.lnk'

$lnk = $ws.CreateShortcut($shortcutPath)
$lnk.TargetPath = 'wscript.exe'
$lnk.Arguments = '"' + (Join-Path $AppDir 'Turtle.vbs') + '"'
$lnk.WorkingDirectory = $AppDir
$lnk.IconLocation = (Join-Path $AppDir 'turtle.ico') + ',0'
$lnk.Description = 'Turtle — Full-Screen Study Flip Clock'
$lnk.Save()

Write-Host "Shortcut created on Desktop: $shortcutPath" -ForegroundColor Green
