#Requires -Version 5.1
<#
.SYNOPSIS
  통화 AI pending API 스모크 (플랜 api-smoke).

.DESCRIPTION
  동일 액세스 토큰으로 목록·상세를 호출한다.
  사용 전 브라우저에서 로그인 후 Application > Local Storage 의 hanahearing_accessToken 값을 복사하거나,
  환경 변수 HANAHEARING_ACCESS_TOKEN 에 설정한다.

.EXAMPLE
  $env:HANAHEARING_ACCESS_TOKEN = 'eyJ...'
  .\smoke-pending-api.ps1 -BaseUrl 'http://localhost:8080' -RequestId 11

.EXAMPLE
  .\smoke-pending-api.ps1 -Token 'eyJ...' -BaseUrl 'http://localhost:9137'
#>
param(
    [string] $BaseUrl = 'http://localhost:8080',
    [string] $Token = $env:HANAHEARING_ACCESS_TOKEN,
    [int] $RequestId = 0
)

$ErrorActionPreference = 'Stop'
$BaseUrl = $BaseUrl.TrimEnd('/')

if ([string]::IsNullOrWhiteSpace($Token)) {
    Write-Error 'Missing token: pass -Token or set env HANAHEARING_ACCESS_TOKEN (e.g. copy hanahearing_accessToken from browser localStorage).'
}

$headers = @{
    Authorization = "Bearer $Token"
    Accept        = 'application/json'
}

Write-Host "GET $BaseUrl/api/customer/call-ai/pending" -ForegroundColor Cyan
$list = Invoke-RestMethod -Uri "$BaseUrl/api/customer/call-ai/pending" -Headers $headers -Method Get
$code = $list.code
$result = $list.result
$arr = @($result)
Write-Host "code=$code resultCount=$($arr.Length)" -ForegroundColor Green
if ($arr.Length -gt 0) {
    $first = $arr[0]
    Write-Host ("firstItem requestId={0} franchiseId={1} reviewStatus={2}" -f $first.requestId, $first.franchiseId, $first.reviewStatus)
    if ($RequestId -le 0) {
        $RequestId = [int]$first.requestId
    }
}

if ($RequestId -le 0) {
    Write-Warning 'Pending list empty; skip detail. Check DB/franchise/token (see local-pending-ui-verify.sql).'
    exit 0
}

Write-Host "GET $BaseUrl/api/customer/call-ai/pending/$RequestId" -ForegroundColor Cyan
$detail = Invoke-RestMethod -Uri "$BaseUrl/api/customer/call-ai/pending/$RequestId" -Headers $headers -Method Get
Write-Host "code=$($detail.code) requestId=$($detail.result.requestId) reviewStatus=$($detail.result.reviewStatus)" -ForegroundColor Green
