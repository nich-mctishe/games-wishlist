Feature: Validating the wishlist data
  As the owner of the wishlist
  I want mistakes in the YAML caught before they reach the site
  So that a typo can never break the published page

  Scenario: The wishlist committed to this repository is valid
    When I validate the wishlist of this repository
    Then the command succeeds
    And the output mentions "Wishlist is valid"

  Scenario: A consistent wishlist passes
    Given a project whose wishlist contains these games:
      | name  |
      | Stray |
      | Halo  |
    When I validate the wishlist
    Then the command succeeds
    And the output mentions "2 games across 1 consoles"

  Scenario: A repeated slug is reported with its location
    Given a project whose wishlist repeats the slug "stray"
    When I validate the wishlist
    Then the command fails
    And the output mentions "games[1].slug"
    And the output mentions "duplicate-slug"

  Scenario: A game referring to an undefined console is reported
    Given a project whose wishlist has a game on the undefined console "dreamcast"
    When I validate the wishlist
    Then the command fails
    And the output mentions "unknown-console"

  Scenario: A misspelled field is caught rather than silently ignored
    Given a project whose wishlist misspells the field "played" as "playd"
    When I validate the wishlist
    Then the command fails
    And the output mentions "playd"

  Scenario: A YAML syntax error is reported plainly
    Given a project whose wishlist is not valid YAML
    When I validate the wishlist
    Then the command fails
    And the output mentions "not valid YAML"

  Scenario: A project with no wishlist file fails clearly
    Given a project with no wishlist file
    When I validate the wishlist
    Then the command fails
    And the output mentions "Could not validate the wishlist data"

  Scenario: A corrupt art manifest is caught too
    Given a project whose wishlist contains these games:
      | name  |
      | Stray |
    And the art manifest file contains "{ broken"
    When I validate the wishlist
    Then the command fails
