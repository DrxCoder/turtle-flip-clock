' Silent launcher for Turtle — Study Flip Clock (Windows)
' Opens Turtle in a clean standalone app window with no console flash.
Option Explicit

Dim fso, sh, url, chromePath, edgePath, edgePath2, appCmd, localHtml
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")

' Prefer the live HTTPS PWA URL (enables Wake Lock + offline Service Worker caching).
' Pass "local" as first argument to force opening the local index.html file.
localHtml = fso.GetParentFolderName(WScript.ScriptFullName) & "\index.html"
If WScript.Arguments.Count > 0 And LCase(WScript.Arguments(0)) = "local" Then
  url = "file:///" & Replace(localHtml, "\", "/")
Else
  url = "https://drxcoder.github.io/turtle-flip-clock/"
End If

chromePath = "C:\Program Files\Google\Chrome\Application\chrome.exe"
edgePath   = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
edgePath2  = "C:\Program Files\Microsoft\Edge\Application\msedge.exe"

If fso.FileExists(edgePath) Then
  appCmd = """" & edgePath & """ --app=""" & url & """ --start-maximized"
ElseIf fso.FileExists(edgePath2) Then
  appCmd = """" & edgePath2 & """ --app=""" & url & """ --start-maximized"
ElseIf fso.FileExists(chromePath) Then
  appCmd = """" & chromePath & """ --app=""" & url & """ --start-maximized"
Else
  appCmd = url
End If

sh.Run appCmd, 1, False
