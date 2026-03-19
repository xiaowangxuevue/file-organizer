# File Organizer Skill for Gemini CLI

This is a skill for the Google Gemini CLI that automatically organizes files in a directory into subfolders based on their file extension.

## What it Does

This skill scans a target directory and moves files into subdirectories like `python/`, `web/`, `docs/`, and `images/` according to their file type. It's a great way to quickly clean up a messy folder.

The logic is handled by a simple Node.js script contained within the skill.

## Requirements

*   **Google Gemini CLI**: This skill is designed to be used with the Gemini CLI.
*   **Node.js**: The underlying script requires the Node.js runtime to be installed on your system.

## Installation

1.  Download the `file-organizer.skill` file from the [Releases page](https://github.com/xiaowangxuevue/file-organizer/releases) of this repository.
2.  Install the skill using the Gemini CLI command:
    ```bash
    gemini skills install /path/to/file-organizer.skill
    ```
3.  Manually reload the skills in your Gemini CLI session by typing the following command and pressing Enter:
    ```
    /skills reload
    ```

## Usage

Once the skill is installed and reloaded, you can activate it by asking the Gemini CLI to perform the task.

**Example:**

```
> Help me organize the files in the current directory.
```

The agent will then follow the skill's workflow by confirming the target directory and running the script.
