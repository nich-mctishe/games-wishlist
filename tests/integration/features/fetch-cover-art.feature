Feature: Fetching cover art
  As the owner of the wishlist
  I want each game matched to its IGDB cover once and the match recorded
  So that the site can link straight to IGDB's image, with nothing to store

  Background:
    Given a project whose wishlist contains these games:
      | name            |
      | Stray           |
      | Alien Isolation |
    And IGDB knows these games:
      | name            | id | image  |
      | Stray           | 10 | costray |
      | Alien Isolation | 20 | coalien |

  Scenario: New games are matched and their cover image ids recorded
    When I fetch the cover art
    Then the command succeeds
    And the art manifest records the cover with image id "costray" for "stray"
    And the art manifest records the cover with image id "coalien" for "alien-isolation"
    And the art manifest records "stray" as an "exact" match
    And the output mentions "Matched: 2"

  Scenario: Games that are already matched are never queried again
    Given the cover art has already been fetched
    When I fetch the cover art
    Then the command succeeds
    And IGDB received no requests
    And the output mentions "Already matched: 2"

  Scenario: Refreshing one game queries only that game
    Given the cover art has already been fetched
    When I fetch the cover art with "--refresh stray"
    Then the command succeeds
    And IGDB was searched for exactly "Stray"

  Scenario: A manual override wins over matching by title
    Given the wishlist also contains "Civilisation 6"
    And IGDB knows game id 77 named "Sid Meier's Civilization VI" with image "cociv"
    And the overrides file maps "civilisation-6" to 77
    When I fetch the cover art
    Then the command succeeds
    And the art manifest records "civilisation-6" as an "override" match
    And IGDB was not searched for "Civilisation 6"

  Scenario: An uncertain title match is flagged for review
    Given the wishlist also contains "Civilisation 6"
    And a search for "Civilisation 6" on IGDB only finds "Sid Meier's Civilization VI" with id 77 and image "cociv"
    When I fetch the cover art
    Then the command succeeds
    And the art manifest records "civilisation-6" as a "closest" match
    And the output mentions "Needs review"
    And the output mentions "civilisation-6"
    And the output mentions "yarn art:search"

  Scenario: A game IGDB has never heard of is reported, not fatal
    Given the wishlist also contains "Totally Unknown Game"
    When I fetch the cover art
    Then the command succeeds
    And the art manifest records "stray" as an "exact" match
    And the output mentions "No cover found on IGDB"
    And the output mentions "totally-unknown-game"

  Scenario: A failed lookup for one game does not stop the others
    Given IGDB fails when it is searched for "Stray"
    When I fetch the cover art
    Then the command fails
    And the art manifest records "alien-isolation" as an "exact" match
    And the art manifest has no entry for "stray"
    And the output mentions "Failed: 1"

  Scenario: Missing credentials fail before any request is made
    Given no IGDB credentials are configured
    When I fetch the cover art
    Then the command fails
    And the output mentions "IGDB_CLIENT_ID"
    And IGDB received no requests

  Scenario: Rejected credentials fail once, early, without leaking the secret
    Given IGDB rejects the credentials
    When I fetch the cover art
    Then the command fails
    And the output mentions "HTTP 403"
    And no art manifest is written
    And the output never contains the client secret

  Scenario: Credentials can come from a git-ignored .env.local file
    Given the credentials are in the project's .env.local file instead of the environment
    When I fetch the cover art
    Then the command succeeds
    And the art manifest records "stray" as an "exact" match
    And the art manifest records "alien-isolation" as an "exact" match

  Scenario: A bundle that IGDB lists first is not chosen over the game
    Given the wishlist also contains "Halo Infinite"
    And a search for "Halo Infinite" on IGDB returns, in this order:
      | name                     | id | image   | type      | year | platforms |
      | Halo Infinite Collection | 31 | cobundl | Bundle    | 2022 | 167       |
      | Halo Infinite            | 32 | cohalo  | Main Game | 2021 | 167       |
    When I fetch the cover art
    Then the command succeeds
    And the art manifest records "halo-infinite" as IGDB game 32
    And the art manifest records "halo-infinite" as an "exact" match

  Scenario: The release on the game's console is chosen over another platform's
    Given the wishlist also contains "Silent Hill 2"
    And a search for "Silent Hill 2" on IGDB returns, in this order:
      | name         | id | image   | type      | year | platforms |
      | Silent Hill 2 | 41 | coold   | Main Game | 2001 | 8         |
      | Silent Hill 2 | 42 | conew   | Remake    | 2024 | 167,6     |
    When I fetch the cover art
    Then the command succeeds
    And the art manifest records "silent-hill-2" as IGDB game 42
    And the art manifest records "silent-hill-2" as an "exact" match

  Scenario: A title with an accent is searched for without it
    Given the wishlist also contains "Ghost of Yōtei"
    And IGDB knows game id 55 named "Ghost of Yotei" with image "coghost"
    When I fetch the cover art
    Then the command succeeds
    And the art manifest records "ghost-of-y-tei" as IGDB game 55
