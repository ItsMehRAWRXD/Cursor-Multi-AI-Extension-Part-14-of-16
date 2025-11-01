if (-not $env:TINY_WRAPPER) {
    Add-Type -AssemblyName System.Security
    Write-Output "System.Security loaded"
}