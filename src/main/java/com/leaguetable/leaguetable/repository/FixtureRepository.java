package com.leaguetable.leaguetable.repository;

import com.leaguetable.leaguetable.models.Fixtures;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FixtureRepository extends JpaRepository<Fixtures, Long> {
    @Query("SELECT f FROM Fixtures f WHERE f.league.league_name = :leagueName")
    List<Fixtures> findByLeague_LeagueName(@Param("leagueName") String leagueName);
    
    @Query("SELECT f FROM Fixtures f WHERE f.league.league_name = :leagueName AND f.played = false")
    List<Fixtures> findByLeague_LeagueNameAndPlayedFalse(@Param("leagueName") String leagueName);
    
    @Query("SELECT f FROM Fixtures f WHERE f.homeTeam = :homeTeam OR f.awayTeam = :awayTeam")
    List<Fixtures> findByHomeTeamOrAwayTeam(@Param("homeTeam") String homeTeam, @Param("awayTeam") String awayTeam);
}
