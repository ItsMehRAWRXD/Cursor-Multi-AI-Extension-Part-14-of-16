# Usage Examples

# Encrypt "module.dll" with ChaCha20, emit C++ loader to file:
.\Encrypt-PolymorphicLoader.ps1 `
  -InputFile module.dll `
  -Algorithm chacha `
  -Language cpp `
  -OutputFile stub.cpp

# Encrypt "doc.docx" with AES-256-CBC, emit Java loader to console:
.\Encrypt-PolymorphicLoader.ps1 `
  -InputFile report.docx `
  -Algorithm aes `
  -Language java

# Encrypt "beacon.dll" with Camellia, emit C loader:
.\Encrypt-PolymorphicLoader.ps1 `
  -InputFile beacon.dll `
  -Algorithm camellia `
  -Language c

# Encrypt "payload.exe" with AES, emit ASM loader:
.\Encrypt-PolymorphicLoader.ps1 `
  -InputFile payload.exe `
  -Algorithm aes `
  -Language asm `
  -OutputFile loader.asm