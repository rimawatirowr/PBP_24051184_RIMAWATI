# LKP 5A: Aplikasi JavaFX "Halo, JavaFX!"

Aplikasi form sapaan dengan JavaFX (Stage, Scene, VBox, Label, TextField, Button) dan event handler berbasis lambda.

- **Nama:** Rimawati
- **NIM:** 240511184

## Menjalankan

Buka folder ini di IntelliJ IDEA (File > Open, pilih `pom.xml`), lalu:

- Panel **Maven** > **Plugins** > **javafx** > klik dua kali **javafx:run**, atau
- dari terminal (jika Maven terpasang):

```
mvn clean javafx:run
```

Membutuhkan JDK 17 atau lebih baru.

## Skenario Uji

1. Input kosong, klik **Sapa!**: tampil `Nama tidak boleh kosong!` (merah).
2. Isi nama, klik **Sapa!**: tampil `Halo, <nama>! Selamat datang di JavaFX.` (biru).

## Screenshots

| No | Keterangan | Gambar |
|----|------------|--------|
| 1 | Isi folder Pertemuan 9 | ![1](screenshots/01-isi-folder-pertemuan9.png) |
| 2 | Custom Setup JDK 21 | ![2](screenshots/02-jdk-custom-setup.png) |
| 3 | Change / Repair / Remove JDK | ![3](screenshots/03-jdk-change-repair-remove.png) |
| 4 | Folder bin Apache Maven | ![4](screenshots/04-folder-bin-maven.png) |
| 5 | System Properties (Advanced) | ![5](screenshots/05-system-properties.png) |
| 6 | Environment Variables | ![6](screenshots/06-environment-variables.png) |
| 7 | Proyek di VS Code | ![7](screenshots/07-vscode-proyek.png) |
| 8 | Membuat struktur proyek di PowerShell | ![8](screenshots/08-powershell-buat-struktur.png) |
| 9 | Menjalankan `mvn clean javafx:run` | ![9](screenshots/09-mvn-clean-javafx-run.png) |
| 10 | Hasil aplikasi Sapaan | ![10](screenshots/10-hasil-aplikasi.png) |
