package com.example.demo;

public class GuessPayload {
    private double distance, lat, lon;
    private boolean won;

    public GuessPayload(double distance, double lat, double lon, boolean won) {
        this.distance = distance;
        this.lat = lat;
        this.lon = lon;
        this.won = won;
    }

    public double getDistance() {
        return distance;
    }

    public double getLat() {
        return lat;
    }

    public double getLon() {
        return lon;
    }

    public boolean isWon() {
        return won;
    }
}
