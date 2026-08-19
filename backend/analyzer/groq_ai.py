import os
import json
import time

from dotenv import load_dotenv
from openai import OpenAI


load_dotenv()


client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1",
    timeout=30.0,
    max_retries=1
)


def analyze_with_ai(
    language,
    code,
    analysis_issues
):

    # --------------------------------------------------
    # NO FINDINGS
    # --------------------------------------------------

    if not analysis_issues:

        return {
            "quality": 100,
            "security": 100,
            "issues": []
        }

    # --------------------------------------------------
    # CLEAN FINDINGS
    # Send only the information Groq actually needs.
    # This avoids sending CodeRabbit's long internal
    # codegen instructions to the model.
    # --------------------------------------------------

    clean_findings = []

    for issue in analysis_issues:

        clean_findings.append({
            "file": issue.get(
                "file",
                ""
            ),
            "line": issue.get(
                "line",
                ""
            ),
            "severity": issue.get(
                "severity",
                ""
            ),
            "type": issue.get(
                "type",
                ""
            ),
            "rule": issue.get(
                "rule",
                ""
            ),
            "message": issue.get(
                "message",
                ""
            )
        })

    findings_json = json.dumps(
        clean_findings,
        indent=2
    )

    prompt = f"""
You are an experienced Software Security Engineer.

The following findings were detected by automated
code-review tools.

IMPORTANT:

The findings are the ONLY source of truth.

Do not invent additional issues.

Explain only the provided findings.

Programming language:
{language}

Detected findings:
{findings_json}

Source code:
{code}

For every finding:

1. Keep the exact file.
2. Keep the exact line when available.
3. Keep the exact severity when available.
4. Keep the exact type when available.
5. Keep the exact rule when available.
6. Keep the original message.
7. Add a simple student-friendly explanation.
8. Add a practical suggested fix.

QUALITY SCORE:

Start from 100.

Reduce the quality score only because of the
provided findings.

Do not invent issues.

SECURITY SCORE:

Start from 100.

Reduce the security score only for findings that
are genuinely security-related.

Do not treat ordinary maintainability or reliability
issues as security vulnerabilities.

Return ONLY a valid JSON object.

Do not use Markdown.
Do not use code fences.
Do not add any text before or after the JSON.

Use exactly this structure:

{{
    "quality": 0,
    "security": 0,
    "issues": [
        {{
            "file": "",
            "line": "",
            "severity": "",
            "type": "",
            "rule": "",
            "message": "",
            "ai_explanation": "",
            "suggested_fix": ""
        }}
    ]
}}

The number of issues MUST be exactly
{len(clean_findings)}.

Never add extra issues.
"""

    # --------------------------------------------------
    # GROQ REQUEST
    # --------------------------------------------------

    last_error = None

    for attempt in range(2):

        try:

            print(
                f"\n========== GROQ ATTEMPT {attempt + 1} =========="
            )

            response = client.chat.completions.create(

                model="openai/gpt-oss-20b",

                messages=[
                    {
                        "role": "system",
                        "content": (
                            "You are a software security "
                            "analysis assistant. "
                            "Return only valid JSON. "
                            "Never invent findings."
                        )
                    },
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],

                temperature=0
            )

            text = (
                response
                .choices[0]
                .message
                .content
                .strip()
            )

            print(
                "\n========== AI RESPONSE =========="
            )

            print(text)

            print(
                "=================================\n"
            )

            # --------------------------------------------------
            # REMOVE POSSIBLE MARKDOWN FENCES
            # --------------------------------------------------

            if text.startswith(
                "```json"
            ):

                text = text[
                    7:
                ].strip()

            elif text.startswith(
                "```"
            ):

                text = text[
                    3:
                ].strip()

            if text.endswith(
                "```"
            ):

                text = text[
                    :-3
                ].strip()

            # --------------------------------------------------
            # PARSE JSON
            # --------------------------------------------------

            result = json.loads(
                text
            )

            # --------------------------------------------------
            # VALIDATE RESPONSE
            # --------------------------------------------------

            if not isinstance(
                result,
                dict
            ):

                raise ValueError(
                    "AI response is not a JSON object."
                )

            if "quality" not in result:

                raise ValueError(
                    "AI response is missing quality."
                )

            if "security" not in result:

                raise ValueError(
                    "AI response is missing security."
                )

            if "issues" not in result:

                raise ValueError(
                    "AI response is missing issues."
                )

            if not isinstance(
                result["issues"],
                list
            ):

                raise ValueError(
                    "AI issues must be a list."
                )

            # --------------------------------------------------
            # ENSURE ISSUE COUNT
            # --------------------------------------------------

            if len(
                result["issues"]
            ) != len(clean_findings):

                raise ValueError(
                    "AI returned an incorrect number "
                    "of issues."
                )

            # --------------------------------------------------
            # SUCCESS
            # --------------------------------------------------

            print(
                "GROQ ANALYSIS SUCCESS"
            )

            return result

        except Exception as error:

            last_error = error

            print(
                "\n========== GROQ ERROR =========="
            )

            print(error)

            print(
                "================================\n"
            )

            if attempt == 0:

                print(
                    "Retrying Groq request..."
                )

                time.sleep(2)

    # --------------------------------------------------
    # BOTH ATTEMPTS FAILED
    # --------------------------------------------------

    print(
        "\n========== GROQ FINAL ERROR =========="
    )

    print(last_error)

    print(
        "=======================================\n"
    )

    raise last_error