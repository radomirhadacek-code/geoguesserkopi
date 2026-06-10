package com.example.demo;

import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.Map;
import java.util.Random;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class Controller {

    private final double[][] cities = {
            {50.0755, 14.4378}, {48.8566, 2.3522}, {51.5074, -0.1278},
            {40.7128, -74.0060}, {35.6762, 139.6503}, {41.9028, 12.4964},
            {52.5200, 13.4050}, {-33.8688, 151.2093}, {-22.9068, -43.1729},
            {30.0444, 31.2357}
    };
    private double[] currentLocation;

    @GetMapping("/getCoordinates")
    public double[] getRandomCoordinates() {
        currentLocation = cities[new Random().nextInt(cities.length)];
        System.out.println("Current location to guess: " + Arrays.toString(currentLocation));
        return currentLocation;
    }

    @PostMapping("/guess")
    public GuessPayload checkGuess(@RequestBody Map<String, String> request) {
        String guessStr = request.get("guess");
        System.out.println("Player guess: " + guessStr);

        String[] gParts = guessStr.split(",");
        double gLat = Double.parseDouble(gParts[0].trim());
        double gLng = Double.parseDouble(gParts[1].trim());

        double tLat = currentLocation[0];
        double tLng = currentLocation[1];

        // Haversine formula
        double R = 6371; // Poloměr Země v km
        double dLat = Math.toRadians(tLat - gLat);
        double dLng = Math.toRadians(tLng - gLng);

        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(Math.toRadians(gLat)) * Math.cos(Math.toRadians(tLat)) *
                        Math.sin(dLng / 2) * Math.sin(dLng / 2);

        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        double distance = R * c;

        boolean won = distance < 50;

        return new GuessPayload(
                distance,
                tLat,
                tLng,
                won
        );
    }
}