---
name: file-organizer
description: Organizes files in a directory into subfolders based on file extension. Use when a user wants to clean up a folder.
---

# File Organizer Skill

## Goal

This skill organizes files within a specified directory by moving them into subfolders named after their file type (e.g., `python`, `web`, `docs`).

## Workflow

1.  **Confirm the Target Directory:**
    *   Ask the user which directory they want to organize.
    *   If the user doesn't specify a directory, default to the current working directory (`.`).
    *   Confirm the final target directory with the user before proceeding.


2.  **Locate and Explain the Script:**
    *   This skill uses the `scripts/organize-files.js` script to perform the file organization.
    *   Inform the user that you will be running this script to move the files.

3.  **Execute the Script:**
    *   Construct the command to run the script using `run_shell_command`. The command should be:
        ```bash
        node <path-to-skill>/scripts/organize-files.js <target_directory>
        ```
    *   Replace `<path-to-skill>` with the absolute path to this skill's root directory.
    *   Replace `<target_directory>` with the directory confirmed in step 1.

4.  **Report Results:**
    *   Show the output from the script to the user.
    *   Confirm that the file organization is complete.
