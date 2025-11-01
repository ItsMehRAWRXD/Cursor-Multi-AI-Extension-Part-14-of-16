param([string]$f,[string]$v='data')
$b=[IO.File]::ReadAllBytes($f)
"static unsigned char $v[]={$(($b|%{'0x{0:X2}'-f$_})-join',')};`nstatic size_t ${v}_len=$($b.Length);"