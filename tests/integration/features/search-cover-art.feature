Feature: Searching IGDB for the right game
  As the owner of the wishlist
  I want to list what IGDB knows under a name
  So that I can pin the correct game when the automatic match is wrong

  Background:
    Given a project whose wishlist contains these games:
      | name  |
      | Stray |

  Scenario: Candidates are listed with their ids, best match first
    Given a search for "Silent Hill" on IGDB returns, in this order:
      | name                 | id     | image  | type      | year | platforms |
      | Silent Hill: Origins | 484    | coorig | Main Game | 2007 | 8         |
      | Silent Hill f        | 222343 | cof    | Main Game | 2025 | 167,6     |
    When I search IGDB for "Silent Hill"
    Then the command succeeds
    And the output mentions "222343  Silent Hill f  [Main Game, 2025]  ps5"
    And the output mentions "484  Silent Hill: Origins  [Main Game, 2007]  none of your consoles"
    And the output lists "222343" before "484"
    And the output mentions "config/igdb-overrides.yaml"

  Scenario: A name IGDB does not know is reported, not an error
    When I search IGDB for "Totally Unknown Game"
    Then the command succeeds
    And the output mentions "no game with a cover matching"

  Scenario: A search needs a name
    When I search IGDB without giving a name
    Then the command fails
    And the output mentions "Usage: yarn art:search"
    And IGDB received no requests

  Scenario: Missing credentials fail before any request is made
    Given no IGDB credentials are configured
    When I search IGDB for "Stray"
    Then the command fails
    And the output mentions "IGDB_CLIENT_ID"
    And IGDB received no requests
