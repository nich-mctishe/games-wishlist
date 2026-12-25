Feature: Fetching game facts
  As the owner of the wishlist
  I want each game's synopsis, genres and time to beat saved once from IGDB
  So that the game's details can describe it without asking IGDB on every visit

  Background:
    Given a project whose wishlist contains these games:
      | name  |
      | Stray |

  Scenario: A matched game's facts are fetched and saved
    Given IGDB knows these games:
      | name  | id | image   | summary          | genres           | hours |
      | Stray | 10 | costray | A cat in a city. | Adventure,Indie  | 6     |
    And the cover art has already been fetched
    When I fetch game facts
    Then the command succeeds
    And the output mentions "1 updated, 0 already complete"
    And the saved summary for "stray" is "A cat in a city."
    And the saved genres for "stray" are "Adventure,Indie"
    And the saved normal pace for "stray" is 6 hours

  Scenario: Facts that are already complete are not asked for again
    Given IGDB knows these games:
      | name  | id | image   | summary          | genres           | hours |
      | Stray | 10 | costray | A cat in a city. | Adventure,Indie  | 6     |
    And the cover art has already been fetched
    And the game facts have already been fetched
    When I fetch game facts
    Then the command succeeds
    And the output mentions "0 updated, 1 already complete"
    And IGDB received no requests

  Scenario: A game IGDB has only some facts for is reported, not failed, and asked about again
    Given IGDB knows these games:
      | name  | id | image   | summary          |
      | Stray | 10 | costray | A cat in a city. |
    And the cover art has already been fetched
    When I fetch game facts
    Then the command succeeds
    And the output mentions "IGDB lists no genres for: stray"
    And the output mentions "IGDB has no time to beat for: stray"
    And the saved summary for "stray" is "A cat in a city."
    When I fetch game facts
    Then the command succeeds
    And IGDB was asked about game facts

  Scenario: Games without a cover match yet are skipped without asking IGDB
    When I fetch game facts
    Then the command succeeds
    And the output mentions "no IGDB match yet (run yarn art:fetch): 1"
    And IGDB received no requests

  Scenario: Missing credentials fail before any request is made
    Given no IGDB credentials are configured
    When I fetch game facts
    Then the command fails
    And the output mentions "IGDB_CLIENT_ID"
    And IGDB received no requests
