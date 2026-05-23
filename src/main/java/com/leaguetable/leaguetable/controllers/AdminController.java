package com.leaguetable.leaguetable.controllers;

import com.leaguetable.leaguetable.models.Leagues;
import com.leaguetable.leaguetable.models.Standings;
import com.leaguetable.leaguetable.repository.LeagueRepository;
import com.leaguetable.leaguetable.repository.StandingsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private LeagueRepository leaguesRepo;

    @Autowired
    private StandingsRepository standingsRepo;

    // Get all leagues
    @GetMapping("/leagues")
    public List<Leagues> getAllLeagues() {
        return leaguesRepo.findAll();
    }

    // Create a new league
    @PostMapping("/create-league")
    public Leagues createLeague(@RequestBody Leagues league) {
        if (leaguesRepo.existsById(league.getLeagueName())) {
            throw new RuntimeException("League already exists.");
        }
        return leaguesRepo.save(league);
    }

    // Get all teams
    @GetMapping("/teams")
    public List<Standings> getAllTeams() {
        return standingsRepo.findAll();
    }

    // Add a team to a league
    @PostMapping("/add-team")
    public Standings addTeamToLeague(@RequestBody AddTeamRequest request) {
        Leagues league = leaguesRepo.findById(request.getLeagueName())
                .orElseThrow(() -> new RuntimeException("League not found"));

        Standings team = request.getTeam();
        team.setLeague(league);
        return standingsRepo.save(team);
    }

    // Update team stats
    @PutMapping("/update-team/{teamId}")
    public Standings updateTeamStats(@PathVariable Long teamId, @RequestBody Standings updated) {
        Standings existing = standingsRepo.findById(teamId)
                .orElseThrow(() -> new RuntimeException("Team not found"));

        existing.setPoints(updated.getPoints());
        existing.setGamesPlayed(updated.getGamesPlayed());
        existing.setWins(updated.getWins());
        existing.setLosses(updated.getLosses());
        existing.setDraws(updated.getDraws());

        return standingsRepo.save(existing);
    }

    // Delete a team
    @DeleteMapping("/team/{teamId}")
    public void deleteTeam(@PathVariable Long teamId) {
        standingsRepo.deleteById(teamId);
    }

    // Delete a league
    @DeleteMapping("/league/{leagueName}")
    public void deleteLeague(@PathVariable String leagueName) {
        leaguesRepo.deleteById(leagueName);
    }

    // DTO for add team request
    public static class AddTeamRequest {
        private String leagueName;
        private Standings team;

        public String getLeagueName() {
            return leagueName;
        }

        public void setLeagueName(String leagueName) {
            this.leagueName = leagueName;
        }

        public Standings getTeam() {
            return team;
        }

        public void setTeam(Standings team) {
            this.team = team;
        }
    }

}
