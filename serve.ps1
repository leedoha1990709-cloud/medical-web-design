param(
    [int]$Port = 3100,
    [string]$Sample = "samples\01-luminous-clinic"
)

$root = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }
$siteRoot = Join-Path $root $Sample
$reservationsFile = Join-Path $root "reservations.local.json"

if (-not (Test-Path $siteRoot)) {
    Write-Host "[ERROR] 샘플 폴더를 찾을 수 없습니다: $siteRoot" -ForegroundColor Red
    exit 1
}

$localIp = (Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
    Where-Object { $_.IPAddress -notlike "127.*" -and $_.IPAddress -notlike "169.254.*" } |
    Select-Object -First 1 -ExpandProperty IPAddress)

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Prefixes.Add("http://127.0.0.1:$Port/")

try {
    $listener.Start()
} catch {
    Write-Host "[ERROR] 포트 $Port 시작 실패: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

Write-Host "==================================================" -ForegroundColor DarkYellow
Write-Host "  병원 웹디자인 로컬 작업 서버 실행 중" -ForegroundColor Cyan
Write-Host "  대상 샘플: $Sample" -ForegroundColor Gray
Write-Host "  PC 접속:   http://localhost:$Port/" -ForegroundColor Green
if ($localIp) {
    Write-Host "  참고 IP:   $localIp" -ForegroundColor Yellow
}
Write-Host "==================================================" -ForegroundColor DarkYellow

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".json" = "application/json; charset=utf-8"
    ".webp" = "image/webp"
}

$resolvedSiteRoot = (Resolve-Path $siteRoot).Path

function Send-JsonResponse($res, [int]$statusCode, $obj) {
    $json = $obj | ConvertTo-Json -Depth 5 -Compress
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
    $res.StatusCode = $statusCode
    $res.ContentType = "application/json; charset=utf-8"
    $res.OutputStream.Write($bytes, 0, $bytes.Length)
    $res.Close()
}

while ($listener.IsListening) {
    try {
        $ctx = $listener.GetContext()
        $req = $ctx.Request
        $res = $ctx.Response
        $path = $req.Url.LocalPath

        # ── Backend API: POST /api/reservation ──
        if ($path -eq "/api/reservation" -and $req.HttpMethod -eq "POST") {
            try {
                $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
                $rawBody = $reader.ReadToEnd()
                $data = $rawBody | ConvertFrom-Json

                $name = ([string]$data.name).Trim()
                $phone = ([string]$data.phone).Trim()
                if (-not $name -or -not $phone) {
                    Send-JsonResponse $res 400 @{ success = $false; error = "성함과 연락처를 모두 입력해 주세요." }
                    continue
                }

                $entry = [ordered]@{
                    id        = [guid]::NewGuid().ToString("N").Substring(0, 8)
                    createdAt = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
                    name      = $name
                    phone     = $phone
                    program   = ([string]$data.program).Trim()
                    date      = ([string]$data.date).Trim()
                    memo      = ([string]$data.memo).Trim()
                }

                $list = @()
                if (Test-Path $reservationsFile) {
                    $existing = Get-Content $reservationsFile -Raw -Encoding UTF8 | ConvertFrom-Json
                    if ($existing -is [System.Array]) { $list = @($existing) }
                    elseif ($existing) { $list = @($existing) }
                }
                $list += $entry
                $list | ConvertTo-Json -Depth 5 | Set-Content -Path $reservationsFile -Encoding UTF8

                Write-Host "[API] 새 상담 예약 접수: $($entry.name) ($($entry.program))" -ForegroundColor Green
                Send-JsonResponse $res 200 @{ success = $true; id = $entry.id }
            } catch {
                Send-JsonResponse $res 400 @{ success = $false; error = $_.Exception.Message }
            }
            continue
        }

        # ── Backend API: GET /api/reservations ──
        if ($path -eq "/api/reservations" -and $req.HttpMethod -eq "GET") {
            $list = @()
            if (Test-Path $reservationsFile) {
                $existing = Get-Content $reservationsFile -Raw -Encoding UTF8 | ConvertFrom-Json
                if ($existing -is [System.Array]) { $list = @($existing) }
                elseif ($existing) { $list = @($existing) }
            }
            Send-JsonResponse $res 200 @{ success = $true; count = $list.Count; items = $list }
            continue
        }

        if ($path -eq "/") { $path = "/index.html" }

        if ($path -match '(^|/)\.' -or $path -match '\.\.') {
            $res.StatusCode = 403
            $msg = [System.Text.Encoding]::UTF8.GetBytes("Forbidden")
            $res.OutputStream.Write($msg, 0, $msg.Length)
            $res.Close()
            continue
        }

        $relativePath = ($path -replace "^/+", "") -replace "/", "\"
        $candidatePath = Join-Path $resolvedSiteRoot $relativePath
        $fullPath = [System.IO.Path]::GetFullPath($candidatePath)

        if (-not $fullPath.StartsWith($resolvedSiteRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
            $res.StatusCode = 403
            $msg = [System.Text.Encoding]::UTF8.GetBytes("Forbidden")
            $res.OutputStream.Write($msg, 0, $msg.Length)
            $res.Close()
            continue
        }

        if (Test-Path $fullPath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($fullPath).ToLower()
            $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
            $res.ContentType = $contentType
            $res.AddHeader("Cache-Control", "no-cache")
            $bytes = [System.IO.File]::ReadAllBytes($fullPath)
            $res.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $res.StatusCode = 404
            $msg = [System.Text.Encoding]::UTF8.GetBytes("Not Found")
            $res.OutputStream.Write($msg, 0, $msg.Length)
        }
        $res.Close()
    } catch {
        Write-Host "[WARN] Request error: $($_.Exception.Message)" -ForegroundColor Yellow
    }
}
