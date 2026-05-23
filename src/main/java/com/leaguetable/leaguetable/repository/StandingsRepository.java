package com.leaguetable.leaguetable.repository;

import com.leaguetable.leaguetable.models.Standings;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StandingsRepository extends JpaRepository<Standings, Long> {
    @Query("SELECT s FROM Standings s WHERE s.league.league_name = :leagueName")
    List<Standings> findByLeague_LeagueName(@Param("leagueName") String leagueName);
    
    @Query("SELECT s FROM Standings s WHERE s.teamName = :teamName AND s.league.league_name = :leagueName")
    Standings findByTeamNameAndLeague_LeagueName(@Param("teamName") String teamName, @Param("leagueName") String leagueName);
}
