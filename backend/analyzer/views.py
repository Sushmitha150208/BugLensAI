from django.http import JsonResponse
import json
import os
import requests

from .groq_ai import analyze_with_ai


def test_api(request):

    password = "test123"

    return JsonResponse({
        "status": "success",
        "message": "BugLens AI Backend Connected Successfully 🚀"
    })


def get_sonar_issues():

    sonar_url = os.getenv(
        "SONAR_HOST_URL",
        "http://localhost:9000"
    )

    project_key = os.getenv(
        "SONAR_PROJECT_KEY",
        "buglens-ai"
    )

    token = os.getenv("SONAR_TOKEN")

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

    for issue in data.get("issues", []):

        issues.append({
            "file": issue.get("component", "").replace(
                f"{project_key}:",
                ""
            ),
            "line": issue.get("line"),
            "severity": issue.get("severity"),
            "type": issue.get("type"),
            "rule": issue.get("rule"),
            "message": issue.get("message"),
            "tags": issue.get("tags", [])
        })

    return issues


def analyze_code(request):

    if request.method == "POST":

        try:
            data = json.loads(request.body)

            language = data.get("language")
            code = data.get("code")

            # Get real issues from SonarQube
            sonar_issues = get_sonar_issues()

            print("\n========== SONARQUBE ISSUES ==========")
            print(sonar_issues)
            print("======================================\n")

            # Let Grok explain SonarQube findings
            result = analyze_with_ai(
                language,
                code,
                sonar_issues
            )

            return JsonResponse(result)

        except Exception as error:

            print("ANALYZE ERROR:", error)

            return JsonResponse({
                "error": str(error)
            }, status=500)

    return JsonResponse({
        "error": "POST request required"
    })