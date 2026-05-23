package com.leaguetable.leaguetable.controllers;

import com.leaguetable.leaguetable.models.Leagues;
import com.leaguetable.leaguetable.models.Standings;
import com.leaguetable.leaguetable.repository.LeagueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class UserController {

    private final LeagueRepository repo;

    public UserController(LeagueRepository repo) {
        this.repo = repo;
    }

    @Autowired
    private LeagueRepository leaguesRepository;

    @GetMapping("/leagues")
    public List<Leagues> getAllLeagues() {
        return repo.findAll();
    }

    @GetMapping("/tables/{league_name}")
    public List<Standings> getStandingsByLeague(@PathVariable String league_name) {
        Leagues league = leaguesRepository.findById(league_name)
                .orElseThrow(() -> new RuntimeException("League not found: " + league_name));

        // Sort teams in descending order of points
        return league.getStandings()
                .stream()
                .sorted(Comparator.comparingInt(Standings::getPoints).reversed())
                .collect(Collectors.toList());
    }

}
