Feature: Keeping folders small
  As the owner of the repository
  I want a folder that grows past 20 source files to be flagged
  So that code stays easy to find instead of piling up in one place

  Scenario: This repository is within the limit
    When I check the folder sizes of this repository
    Then the command succeeds
    And the output mentions "Every folder has 20 source files or fewer"

  Scenario: A folder holding exactly 20 source files passes, however many tests sit beside them
    Given a project folder "src/lib" holding 20 source files and 20 test files
    When I check the folder sizes
    Then the command succeeds

  Scenario: A folder with 21 source files is reported with its count
    Given a project folder "src/lib" holding 21 source files
    When I check the folder sizes
    Then the command fails
    And the output mentions "src/lib: 21 files"
    And the output mentions "Split each into subfolders by theme"

  Scenario: A crowded folder deep inside the project is still found
    Given a project folder "src/services/igdb" holding 25 source files
    When I check the folder sizes
    Then the command fails
    And the output mentions "src/services/igdb: 25 files"

  Scenario: A project with none of the checked folders has nothing to report
    When I check the folder sizes
    Then the command succeeds
