Feature: Checking where games are available
  As the owner of the wishlist
  I want IGDB to tell me which consoles each game is available on
  So that the wishlist does not claim a game is somewhere it is not

  Background:
    Given a project whose wishlist contains these games:
      | name  |
      | Stray |

  Scenario: Platforms IGDB lists that the wishlist lacks are reported, and nothing is changed
    Given IGDB knows these games:
      | name  | id | image   | platforms |
      | Stray | 10 | costray | 167,6     |
    And the cover art has already been fetched
    When I check console availability
    Then the command succeeds
    And the output mentions "`stray` (Stray): add pc"
    And the output mentions "Nothing was changed"
    And the wishlist lists "stray" on exactly "ps5"

  Scenario: --apply adds the missing consoles to the wishlist file
    Given IGDB knows these games:
      | name  | id | image   | platforms |
      | Stray | 10 | costray | 167,6     |
    And the cover art has already been fetched
    When I check console availability with "--apply"
    Then the command succeeds
    And the output mentions "added pc"
    And the wishlist lists "stray" on exactly "ps5,pc"

  Scenario: A console IGDB does not list is only removed when asked
    Given IGDB knows these games:
      | name  | id | image   | platforms |
      | Stray | 10 | costray | 6         |
    And the cover art has already been fetched
    When I check console availability with "--apply"
    Then the output mentions "IGDB does not list ps5 (kept)"
    And the wishlist lists "stray" on exactly "ps5,pc"
    When I check console availability with "--apply --prune"
    Then the command succeeds
    And the wishlist lists "stray" on exactly "pc"

  Scenario: A game for which IGDB lists no platforms is left alone
    Given IGDB knows these games:
      | name  | id | image   |
      | Stray | 10 | costray |
    And the cover art has already been fetched
    When I check console availability with "--apply --prune"
    Then the command succeeds
    And the output mentions "IGDB lists no platforms: 1"
    And the wishlist lists "stray" on exactly "ps5"

  Scenario: Games without a cover match yet are skipped without asking IGDB
    When I check console availability
    Then the command succeeds
    And the output mentions "no IGDB match yet (run yarn art:fetch): 1"
    And IGDB received no requests

  Scenario: Pruning needs --apply
    When I check console availability with "--prune"
    Then the command fails
    And the output mentions "--prune only works together with --apply"

  Scenario: Missing credentials fail before any request is made
    Given no IGDB credentials are configured
    When I check console availability
    Then the command fails
    And the output mentions "IGDB_CLIENT_ID"
    And IGDB received no requests
