package com.leaguetable.leaguetable.controllers;

import com.leaguetable.leaguetable.models.Fixtures;
import com.leaguetable.leaguetable.models.Leagues;
import com.leaguetable.leaguetable.models.Standings;
import com.leaguetable.leaguetable.repository.FixtureRepository;
import com.leaguetable.leaguetable.repository.LeagueRepository;
import com.leaguetable.leaguetable.repository.StandingsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fixtures")
@CrossOrigin(origins = "*")
public class FixtureController {

    @Autowired
    private FixtureRepository fixtureRepository;

    @Autowired
    private LeagueRepository leagueRepository;

    @Autowired
    private StandingsRepository standingsRepository;

    // Get all fixtures for a league
    @GetMapping("/league/{leagueName}")
    public List<Fixtures> getFixturesByLeague(@PathVariable String leagueName) {
        return fixtureRepository.findByLeague_LeagueName(leagueName);
    }

    // Create a fixture
    @PostMapping("/create")
    public Fixtures createFixture(@RequestBody FixtureRequest request) {
        Leagues league = leagueRepository.findById(request.getLeagueName())
                .orElseThrow(() -> new RuntimeException("League not found"));

        Fixtures fixture = new Fixtures(request.getHomeTeam(), request.getAwayTeam(), league);
        return fixtureRepository.save(fixture);
    }

    // Update fixture score
    @PutMapping("/update/{fixtureId}")
    public Fixtures updateFixtureScore(@PathVariable Long fixtureId, @RequestBody ScoreUpdateRequest request) {
        Fixtures fixture = fixtureRepository.findById(fixtureId)
                .orElseThrow(() -> new RuntimeException("Fixture not found"));

        fixture.setHomeScore(request.getHomeScore());
        fixture.setAwayScore(request.getAwayScore());
        fixture.setPlayed(true);

        // Update standings for both teams
        updateStandingsForFixture(fixture);

        return fixtureRepository.save(fixture);
    }

    // Delete a fixture
    @DeleteMapping("/{fixtureId}")
    public void deleteFixture(@PathVariable Long fixtureId) {
        fixtureRepository.deleteById(fixtureId);
    }

    // Generate fixtures for all teams in a league (round-robin with home and away)
    @PostMapping("/generate/{leagueName}")
    public List<Fixtures> generateFixtures(@PathVariable String leagueName) {
        Leagues league = leagueRepository.findById(leagueName)
                .orElseThrow(() -> new RuntimeException("League not found"));

        List<Standings> teams = standingsRepository.findByLeague_LeagueName(leagueName);
        
        // Generate round-robin fixtures with home and away
        for (int i = 0; i < teams.size(); i++) {
            for (int j = i + 1; j < teams.size(); j++) {
                // Home fixture
                Fixtures homeFixture = new Fixtures(teams.get(i).getTeamName(), teams.get(j).getTeamName(), league);
                fixtureRepository.save(homeFixture);
                
                // Away fixture
                Fixtures awayFixture = new Fixtures(teams.get(j).getTeamName(), teams.get(i).getTeamName(), league);
                fixtureRepository.save(awayFixture);
            }
        }

        return fixtureRepository.findByLeague_LeagueName(leagueName);
    }

    // Recalculate all standings for a league based on fixtures
    @PostMapping("/recalculate/{leagueName}")
    public void recalculateStandings(@PathVariable String leagueName) {
        List<Fixtures> fixtures = fixtureRepository.findByLeague_LeagueName(leagueName);
        
        // Reset all standings for this league
        List<Standings> standings = standingsRepository.findByLeague_LeagueName(leagueName);
        for (Standings standing : standings) {
            standing.setPoints(0);
            standing.setGamesPlayed(0);
            standing.setWins(0);
            standing.setLosses(0);
            standing.setDraws(0);
            standingsRepository.save(standing);
        }

        // Calculate standings from fixtures
        for (Fixtures fixture : fixtures) {
            if (fixture.getPlayed()) {
                updateStandingsForFixture(fixture);
            }
        }
    }

    private void updateStandingsForFixture(Fixtures fixture) {
        String homeTeam = fixture.getHomeTeam();
        String awayTeam = fixture.getAwayTeam();
        int homeScore = fixture.getHomeScore();
        int awayScore = fixture.getAwayScore();

        // Get standings for both teams
        Standings homeStanding = standingsRepository.findByTeamNameAndLeague_LeagueName(homeTeam, fixture.getLeague().getLeagueName());
        Standings awayStanding = standingsRepository.findByTeamNameAndLeague_LeagueName(awayTeam, fixture.getLeague().getLeagueName());

        if (homeStanding == null || awayStanding == null) {
            return;
        }

        // Update games played
        homeStanding.setGamesPlayed(homeStanding.getGamesPlayed() + 1);
        awayStanding.setGamesPlayed(awayStanding.getGamesPlayed() + 1);

        // Calculate points based on result
        if (homeScore > awayScore) {
            // Home team wins
            homeStanding.setPoints(homeStanding.getPoints() + 3);
            homeStanding.setWins(homeStanding.getWins() + 1);
            awayStanding.setLosses(awayStanding.getLosses() + 1);
        } else if (awayScore > homeScore) {
            // Away team wins
            awayStanding.setPoints(awayStanding.getPoints() + 3);
            awayStanding.setWins(awayStanding.getWins() + 1);
            homeStanding.setLosses(homeStanding.getLosses() + 1);
        } else {
            // Draw
            homeStanding.setPoints(homeStanding.getPoints() + 1);
            awayStanding.setPoints(awayStanding.getPoints() + 1);
            homeStanding.setDraws(homeStanding.getDraws() + 1);
            awayStanding.setDraws(awayStanding.getDraws() + 1);
        }

        standingsRepository.save(homeStanding);
        standingsRepository.save(awayStanding);
    }

    // DTO for fixture creation
    public static class FixtureRequest {
        private String leagueName;
        private String homeTeam;
        private String awayTeam;

        public String getLeagueName() {
            return leagueName;
        }

        public void setLeagueName(String leagueName) {
            this.leagueName = leagueName;
        }

        public String getHomeTeam() {
            return homeTeam;
        }

        public void setHomeTeam(String homeTeam) {
            this.homeTeam = homeTeam;
        }

        public String getAwayTeam() {
            return awayTeam;
        }

        public void setAwayTeam(String awayTeam) {
            this.awayTeam = awayTeam;
        }
    }

    // DTO for score update
    public static class ScoreUpdateRequest {
        private Integer homeScore;
        private Integer awayScore;

        public Integer getHomeScore() {
            return homeScore;
        }

        public void setHomeScore(Integer homeScore) {
            this.homeScore = homeScore;
        }

        public Integer getAwayScore() {
            return awayScore;
        }

        public void setAwayScore(Integer awayScore) {
            this.awayScore = awayScore;
        }
    }
}
