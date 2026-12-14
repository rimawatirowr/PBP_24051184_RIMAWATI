package com.umc;

import javafx.application.Application;
import javafx.geometry.Insets;
import javafx.geometry.Pos;
import javafx.scene.Scene;
import javafx.scene.control.Button;
import javafx.scene.control.Label;
import javafx.scene.control.TextField;
import javafx.scene.layout.VBox;
import javafx.stage.Stage;

public class MainApp extends Application {

    private static final String STYLE_SUKSES = "-fx-text-fill: #0066cc; -fx-font-size: 16px;";
    private static final String STYLE_GALAT = "-fx-text-fill: red; -fx-font-size: 16px;";

    @Override
    public void start(Stage stage) {
        // Komponen
        Label judul = new Label("Aplikasi Sapaan");
        judul.setStyle("-fx-font-size: 20px; -fx-font-weight: bold;");

        Label labelNama = new Label("Masukkan nama Anda:");
        TextField inputNama = new TextField();
        inputNama.setPromptText("Contoh: Budi");

        Button tombolSapa = new Button("Sapa!");

        Label hasil = new Label();
        hasil.setStyle(STYLE_SUKSES);

        // Event handler
        tombolSapa.setOnAction(e -> {
            String nama = inputNama.getText().trim();
            if (nama.isEmpty()) {
                hasil.setText("Nama tidak boleh kosong!");
                hasil.setStyle(STYLE_GALAT);
            } else {
                hasil.setText("Halo, " + nama + "! Selamat datang di JavaFX.");
                hasil.setStyle(STYLE_SUKSES);
            }
        });

        // Layout
        VBox root = new VBox(12);
        root.setPadding(new Insets(24));
        root.setAlignment(Pos.CENTER);
        root.getChildren().addAll(judul, labelNama, inputNama, tombolSapa, hasil);

        // Scene dan Stage
        Scene scene = new Scene(root, 400, 320);
        stage.setTitle("Halo JavaFX");
        stage.setScene(scene);
        stage.show();
    }

    public static void main(String[] args) {
        launch(args);
    }
}
