from django.http import JsonResponse

import json
import os
import requests
import subprocess
import tempfile
from pathlib import Path
import shlex
import time

from .groq_ai import analyze_with_ai


def test_api(request):
    return JsonResponse({
        "status": "success",
        "message": "BugLens AI Backend Connected Successfully 🚀"
    })


def get_coderabbit_path():
    """
    Get CodeRabbit CLI path from environment.
    Falls back to the current WSL installation path.
    """
    return os.getenv(
        "CODERABBIT_PATH",
        "/home/prabhu/.local/bin/coderabbit"
    )


def convert_to_wsl_path(path):
    """
    Convert Windows path to WSL path only when running on Windows.
    Keep Linux/macOS paths unchanged.
    """

    path = Path(path).resolve()

    if os.name != "nt":
        return str(path)

    windows_path = str(path)

    drive = windows_path[0].lower()

    remaining_path = windows_path[2:].replace(
        "\\",
        "/"
    )

    return f"/mnt/{drive}{remaining_path}"


def run_coderabbit_review(wsl_path):
    """
    Run CodeRabbit inside the temporary Git repository.

    Git safe.directory is configured only for this process.
    No global Git configuration is modified.
    """

    coderabbit_path = get_coderabbit_path()

    command = (
        f"cd {shlex.quote(wsl_path)} && "
        f"GIT_CONFIG_COUNT=1 "
        f"GIT_CONFIG_KEY_0=safe.directory "
        f"GIT_CONFIG_VALUE_0={shlex.quote(wsl_path)} "
        f"{shlex.quote(coderabbit_path)} "
        f"review "
        f"--include-untracked "
        f"--agent "
        f"--base main"
    )

    print(
        "\n========== CODERABBIT COMMAND =========="
    )

    print(command)

    print(
        "========================================\n"
    )

    try:

        result = subprocess.run(
            [
                "wsl",
                "bash",
                "-lc",
                command
            ],
            capture_output=True,
            text=True,
            timeout=180
        )

        print(
            "CODERABBIT RETURN CODE:",
            result.returncode
        )

        print(
            "CODERABBIT STDOUT:",
            result.stdout
        )

        print(
            "CODERABBIT STDERR:",
            result.stderr
        )

        return result

    except subprocess.TimeoutExpired:

        print(
            "CODERABBIT ERROR: Review timed out."
        )

        return None


def review_with_coderabbit(language, code):

    extensions = {
        "python": ".py",
        "javascript": ".js",
        "typescript": ".ts",
        "java": ".java",
        "cpp": ".cpp",
        "c": ".c"
    }

    extension = extensions.get(
        language.lower(),
        ".txt"
    )

    with tempfile.TemporaryDirectory() as temp_dir:

        temp_path = Path(temp_dir)

        code_file = (
            temp_path
            / f"user_code{extension}"
        )

        code_file.write_text(
            code,
            encoding="utf-8"
        )

        # --------------------------------------------------
        # INITIALIZE GIT
        # --------------------------------------------------

        init_result = subprocess.run(
            [
                "git",
                "init",
                "-b",
                "main"
            ],
            cwd=temp_dir,
            capture_output=True,
            text=True
        )

        print(
            "GIT INIT:",
            init_result.stdout
        )

        print(
            "GIT INIT ERROR:",
            init_result.stderr
        )

        if init_result.returncode != 0:

            return (
                "CodeRabbit error: "
                "Git repository initialization failed.\n"
                + init_result.stderr
            )

        # --------------------------------------------------
        # GIT USER CONFIG
        # --------------------------------------------------

        subprocess.run(
            [
                "git",
                "config",
                "user.email",
                "buglens@example.com"
            ],
            cwd=temp_dir,
            capture_output=True,
            text=True
        )

        subprocess.run(
            [
                "git",
                "config",
                "user.name",
                "BugLensAI"
            ],
            cwd=temp_dir,
            capture_output=True,
            text=True
        )

        # --------------------------------------------------
        # CREATE BASELINE COMMIT
        # --------------------------------------------------

        baseline_file = (
            temp_path
            / ".buglens-baseline"
        )

        baseline_file.write_text(
            "BugLensAI baseline",
            encoding="utf-8"
        )

        subprocess.run(
            [
                "git",
                "add",
                ".buglens-baseline"
            ],
            cwd=temp_dir,
            capture_output=True,
            text=True
        )

        baseline_commit = subprocess.run(
            [
                "git",
                "commit",
                "-m",
                "Baseline"
            ],
            cwd=temp_dir,
            capture_output=True,
            text=True
        )

        print(
            "BASELINE COMMIT:",
            baseline_commit.stdout
        )

        print(
            "BASELINE COMMIT ERROR:",
            baseline_commit.stderr
        )

        if baseline_commit.returncode != 0:

            return (
                "CodeRabbit error: "
                "Baseline commit failed.\n"
                + baseline_commit.stderr
            )

        # --------------------------------------------------
        # REMOVE BASELINE FILE
        # --------------------------------------------------

        baseline_file.unlink(
            missing_ok=True
        )

        # --------------------------------------------------
        # CREATE REVIEW BRANCH
        # --------------------------------------------------

        branch_result = subprocess.run(
            [
                "git",
                "checkout",
                "-b",
                "coderabbit-review"
            ],
            cwd=temp_dir,
            capture_output=True,
            text=True
        )

        print(
            "REVIEW BRANCH:",
            branch_result.stdout
        )

        print(
            "REVIEW BRANCH ERROR:",
            branch_result.stderr
        )

        if branch_result.returncode != 0:

            return (
                "CodeRabbit error: "
                "Review branch creation failed.\n"
                + branch_result.stderr
            )

        # --------------------------------------------------
        # VERIFY CODE
        # --------------------------------------------------

        status_result = subprocess.run(
            [
                "git",
                "status",
                "--short"
            ],
            cwd=temp_dir,
            capture_output=True,
            text=True
        )

        print(
            "GIT STATUS:",
            status_result.stdout
        )

        if not status_result.stdout.strip():

            return (
                "CodeRabbit error: "
                "No code changes detected."
            )

        # --------------------------------------------------
        # WINDOWS → WSL PATH
        # --------------------------------------------------

        wsl_path = convert_to_wsl_path(
            temp_path
        )

        # --------------------------------------------------
        # CODERABBIT REVIEW
        # --------------------------------------------------

        result = run_coderabbit_review(
            wsl_path
        )

        # --------------------------------------------------
        # RETRY ONLY FOR TEMPORARY FAILURES
        # --------------------------------------------------

        if result is None:

            print(
                "CodeRabbit timed out. "
                "Retrying once..."
            )

            time.sleep(2)

            result = run_coderabbit_review(
                wsl_path
            )

        elif result.returncode != 0:

            combined_output = (
                result.stdout
                + "\n"
                + result.stderr
            )

            temporary_errors = [
                "connection",
                "timeout",
                "timed out",
                "service unavailable",
                "temporarily unavailable",
                "network"
            ]

            should_retry = any(
                error_word in combined_output.lower()
                for error_word in temporary_errors
            )

            if should_retry:

                print(
                    "Temporary CodeRabbit error detected. "
                    "Retrying once..."
                )

                time.sleep(2)

                result = run_coderabbit_review(
                    wsl_path
                )

        # --------------------------------------------------
        # FINAL RESULT
        # --------------------------------------------------

        if result is None:

            return (
                "CodeRabbit error: "
                "Review timed out."
            )

        if result.returncode != 0:

            return (
                "CodeRabbit error:\n"
                + result.stderr
                + "\n"
                + result.stdout
            )

        return result.stdout


def parse_coderabbit_findings(
    coderabbit_output
):

    findings = []

    for line in coderabbit_output.splitlines():

        line = line.strip()

        if not line:
            continue

        try:

            data = json.loads(line)

        except json.JSONDecodeError:

            continue

        if data.get("type") != "finding":
            continue

        message = data.get(
            "comment"
        )

        if not message:

            message = data.get(
                "codegenInstructions",
                ""
            )

        finding = {
            "file": data.get(
                "fileName",
                ""
            ),

            "severity": data.get(
                "severity",
                ""
            ),

            "message": message
        }

        findings.append(
            finding
        )

    return findings


def get_sonar_issues():

    sonar_url = os.getenv(
        "SONAR_HOST_URL",
        "http://localhost:9000"
    )

    project_key = os.getenv(
        "SONAR_PROJECT_KEY",
        "buglens-ai"
    )

    token = os.getenv(
        "SONAR_TOKEN"
    )

    response = requests.get(
        f"{sonar_url}/api/issues/search",

        params={
            "componentKeys": project_key,
            "resolved": "false",
            "ps": 100
        },

        headers={
            "Authorization": f"Bearer {token}"
        },

        timeout=10
    )

    response.raise_for_status()

    data = response.json()

    issues = []

    for issue in data.get(
        "issues",
        []
    ):

        issues.append({

            "file": issue.get(
                "component",
                ""
            ).replace(
                f"{project_key}:",
                ""
            ),

            "line": issue.get(
                "line"
            ),

            "severity": issue.get(
                "severity"
            ),

            "type": issue.get(
                "type"
            ),

            "rule": issue.get(
                "rule"
            ),

            "message": issue.get(
                "message"
            ),

            "tags": issue.get(
                "tags",
                []
            )
        })

    return issues


def analyze_code(request):

    if request.method != "POST":

        return JsonResponse(
            {
                "error": "POST request required"
            },
            status=405
        )

    try:

        # --------------------------------------------------
        # JSON INPUT
        # --------------------------------------------------

        try:

            data = json.loads(
                request.body
            )

        except json.JSONDecodeError:

            return JsonResponse(
                {
                    "error": (
                        "request body must "
                        "be valid JSON"
                    )
                },
                status=400
            )

        language = data.get(
            "language"
        )

        code = data.get(
            "code"
        )

        # --------------------------------------------------
        # INPUT VALIDATION
        # --------------------------------------------------

        if (
            not isinstance(language, str)
            or not language.strip()
        ):

            return JsonResponse(
                {
                    "error": (
                        "language must be "
                        "a non-empty string"
                    )
                },
                status=400
            )

        if not isinstance(code, str):

            return JsonResponse(
                {
                    "error": "code must be a string"
                },
                status=400
            )

        # --------------------------------------------------
        # SONARQUBE
        # CURRENTLY DISABLED
        # --------------------------------------------------

        sonar_issues = []

        print(
            "\n========== SONARQUBE ISSUES =========="
        )

        print(
            sonar_issues
        )

        print(
            "======================================\n"
        )

        # --------------------------------------------------
        # CODERABBIT
        # --------------------------------------------------

        coderabbit_output = (
            review_with_coderabbit(
                language,
                code
            )
        )

        print(
            "\n========== CODERABBIT REVIEW =========="
        )

        print(
            coderabbit_output
        )

        print(
            "=======================================\n"
        )

        # --------------------------------------------------
        # PARSE CODERABBIT
        # --------------------------------------------------

        coderabbit_issues = (
            parse_coderabbit_findings(
                coderabbit_output
            )
        )

        print(
            "\n========== CODERABBIT FINDINGS =========="
        )

        print(
            coderabbit_issues
        )

        print(
            "==========================================\n"
        )

        # --------------------------------------------------
        # COMBINE FINDINGS
        # --------------------------------------------------

        analysis_issues = (
            sonar_issues
            + coderabbit_issues
        )

        # --------------------------------------------------
        # GROQ AI
        # --------------------------------------------------

        result = analyze_with_ai(
            language,
            code,
            analysis_issues
        )

        # --------------------------------------------------
        # ADD CODERABBIT RAW RESPONSE
        # --------------------------------------------------

        result[
            "coderabbit_review"
        ] = coderabbit_output

        return JsonResponse(
            result
        )

    except Exception as error:

        # Do NOT expose internal exception details
        # to the browser.

        print(
            "\n========== ANALYZE ERROR =========="
        )

        print(
            repr(error)
        )

        print(
            "===================================\n"
        )

        return JsonResponse(
            {
                "error": (
                    "Code analysis failed. "
                    "Please try again."
                )
            },
            status=500
        )