package com.leaguetable.leaguetable.models;


import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

import java.util.ArrayList;
import java.util.List;

@Entity
public class Leagues {
    @Id
    private String league_name;

    // Bi-directional mapping (optional)
    @OneToMany(mappedBy = "league", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<Standings> standings;

    // Fixtures relationship with cascade delete
    @OneToMany(mappedBy = "league", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<Fixtures> fixtures;

    // Constructors, getters, setters

    public Leagues(String leagueName) {
        this.league_name = leagueName;
        this.standings = new ArrayList<>();
        this.fixtures = new ArrayList<>();
    }

    public Leagues() {
        this.standings = new ArrayList<>();
        this.fixtures = new ArrayList<>();
    }


    public String getLeagueName() {
        return league_name;
    }

    public void setLeagueName(String leagueName) {
        this.league_name = leagueName;
    }

    public List<Standings> getStandings() {
        return standings;
    }

    public void setStandings(List<Standings> standings) {
        this.standings = standings;
    }

    public List<Fixtures> getFixtures() {
        return fixtures;
    }

    public void setFixtures(List<Fixtures> fixtures) {
        this.fixtures = fixtures;
    }
}