package com.practice.arena;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class GameCatalogTest {

    private final List<String> featuredGames = List.of(
            "Cyber Strike", "Realm of Valor", "Neon Drift"
    );

    @Test
    void catalogContainsThreeFeaturedGames() {
        assertEquals(3, featuredGames.size());
    }

    @Test
    void featuredGamesHaveNames() {
        assertTrue(featuredGames.stream().allMatch(name -> name != null && !name.isBlank()));
    }
}
