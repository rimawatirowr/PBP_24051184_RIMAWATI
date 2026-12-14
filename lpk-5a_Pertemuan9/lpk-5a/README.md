# LKP 5A: Aplikasi JavaFX "Halo, JavaFX!"

Aplikasi form sapaan dengan JavaFX (Stage, Scene, VBox, Label, TextField, Button)
dan event handler berbasis lambda.

- Nama: Rimawati
- NIM: 240511184

## Menjalankan

Buka folder ini di IntelliJ IDEA (File > Open, pilih `pom.xml`), lalu:

- Panel **Maven** > **Plugins** > **javafx** > klik dua kali **javafx:run**, atau
- dari terminal (jika Maven terpasang): `mvn clean javafx:run`

Membutuhkan JDK 17 atau lebih baru.

## Skenario Uji

1. Input kosong, klik **Sapa!**: tampil `Nama tidak boleh kosong!` (merah).
2. Isi nama, klik **Sapa!**: tampil `Halo, <nama>! Selamat datang di JavaFX.` (biru).
