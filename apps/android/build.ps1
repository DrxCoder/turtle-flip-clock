# Builds release\Turtle.apk on Windows with only the Android SDK and a JDK.
# Same steps as .github/workflows/build-apk.yml.
$ErrorActionPreference = 'Stop'
$root = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
Set-Location $root

function Assert-Ok($step) { if ($LASTEXITCODE -ne 0) { throw "$step failed (exit $LASTEXITCODE)" } }

$sdk = if ($env:ANDROID_HOME) { $env:ANDROID_HOME } else { "$env:LOCALAPPDATA\Android\Sdk" }
$bt = "$sdk\build-tools\34.0.0"
$jar = "$sdk\platforms\android-34\android.jar"
foreach ($p in $bt, $jar) { if (-not (Test-Path $p)) { throw "Missing $p. Install Android SDK 34 from Android Studio's SDK Manager." } }

$out = "$root\build\apk"
if (Test-Path $out) { Remove-Item $out -Recurse -Force }
foreach ($d in "$out\assets\www", "$out\gen", "$out\classes", "$out\dex", "$root\release") { New-Item -ItemType Directory -Force $d | Out-Null }

# Web app, without the ?v= cache busters that file:// pages do not need
Copy-Item web\index.html, web\styles.css, web\app.js, web\scenery.js, web\buddy.js, web\manifest.json, web\icon.svg, web\icon-180.png, web\icon-192.png, web\icon-512.png "$out\assets\www"
$page = "$out\assets\www\index.html"
$html = [IO.File]::ReadAllText($page) -replace '(styles\.css|app\.js|scenery\.js|buddy\.js|manifest\.json|icon\.svg)\?v=[0-9]+', '$1'
[IO.File]::WriteAllText($page, $html)

& "$bt\aapt2.exe" compile --dir apps/android/res -o "$out\res.zip"; Assert-Ok 'aapt2 compile'
& "$bt\aapt2.exe" link -o "$out\unsigned.apk" -I $jar --manifest apps/android/AndroidManifest.xml --java "$out\gen" --auto-add-overlay "$out\res.zip"; Assert-Ok 'aapt2 link'

$sources = Get-ChildItem apps\android\src, "$out\gen" -Recurse -Filter *.java | ForEach-Object FullName
& javac --release 8 -nowarn -classpath $jar -d "$out\classes" $sources; Assert-Ok 'javac'
& jar cf "$out\classes.jar" -C "$out\classes" .; Assert-Ok 'jar'
& "$bt\d8.bat" --release --min-api 24 --lib $jar --output "$out\dex" "$out\classes.jar"; Assert-Ok 'd8'
& jar uf0M "$out\unsigned.apk" -C "$out\dex" classes.dex; Assert-Ok 'add classes.dex'
# Not aapt2 -A: on Windows it stores assets with backslashes, which Android cannot open
& jar uf0M "$out\unsigned.apk" -C $out assets; Assert-Ok 'add web assets'
& "$bt\zipalign.exe" -p -f 4 "$out\unsigned.apk" "$out\aligned.apk"; Assert-Ok 'zipalign'

# Keep this key: Android only installs an update over an app signed with the same one.
$key = "$root\apps\android\turtle.keystore"
if (-not (Test-Path $key)) {
  & keytool -genkeypair -keystore $key -alias turtle -keyalg RSA -keysize 2048 -validity 10000 -storepass turtleflip -keypass turtleflip -dname 'CN=Turtle'
  Assert-Ok 'keytool'
}
& "$bt\apksigner.bat" sign --ks $key --ks-pass pass:turtleflip --ks-key-alias turtle --v4-signing-enabled false --out "$root\release\Turtle.apk" "$out\aligned.apk"; Assert-Ok 'apksigner sign'
& "$bt\apksigner.bat" verify --print-certs "$root\release\Turtle.apk"; Assert-Ok 'apksigner verify'
if ((& jar tf "$root\release\Turtle.apk") -notcontains 'assets/www/index.html') { throw 'index.html is not at assets/www/ in the APK' }
Get-Item "$root\release\Turtle.apk" | Select-Object FullName, Length
