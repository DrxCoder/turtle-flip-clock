' Silent launcher for Turtle — Study Flip Clock (Windows)
' Opens Turtle in a clean standalone app window with no console flash.
Option Explicit

Dim fso, sh, url, chromePath, edgePath, edgePath2, appCmd, localHtml, online
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")

' Opens the local copy, so no internet is needed. Keep the Turtle folder together.
' Pass "online" as first argument to open the website instead.
localHtml = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName)) & "\web\index.html"
If WScript.Arguments.Count > 0 Then online = (LCase(WScript.Arguments(0)) = "online")
If online Then
  url = "https://drxcoder.github.io/turtle-flip-clock/"
Else
  url = "file:///" & Replace(localHtml, "\", "/")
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
