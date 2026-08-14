import os
import json

from dotenv import load_dotenv
from openai import OpenAI


load_dotenv()


client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)


def analyze_with_ai(language, code, sonar_issues):

    prompt = f"""
You are an experienced Software Security Engineer.

The code has already been analyzed by SonarQube.

IMPORTANT RULES:

1. SonarQube is the source of truth for detected issues.
2. DO NOT invent new issues.
3. DO NOT create issues that are not present in the SonarQube findings.
4. DO NOT change SonarQube line numbers.
5. DO NOT change SonarQube severity.
6. DO NOT change SonarQube messages.
7. DO NOT change SonarQube rule IDs.
8. Explain ONLY the issues provided by SonarQube.
9. Give a clear explanation that a student/developer can understand.
10. Suggest a practical fix for each issue.
11. Return ONLY valid JSON.
12. Do NOT use Markdown.
13. Do NOT use ```json.
14. Every JSON property name MUST use double quotes.

Programming language:
{language}

SonarQube detected issues:

{json.dumps(sonar_issues, indent=2)}

Code:

{code}


Return JSON using exactly this structure:

{{
    "quality": 0,
    "security": 0,
    "issues": [
        {{
            "file": "",
            "line": 0,
            "severity": "",
            "type": "",
            "rule": "",
            "message": "",
            "ai_explanation": "",
            "suggested_fix": ""
        }}
    ]
}}


QUALITY SCORE:

Start from 100.

Reduce the quality score based ONLY on the number and severity of SonarQube issues.

Do not invent issues.

SECURITY SCORE:

100 if SonarQube reports no security vulnerabilities.

Reduce the security score ONLY when SonarQube reports security-related vulnerabilities.

Do NOT treat ordinary maintainability or reliability issues as security vulnerabilities.

FOR EVERY ISSUE:

- Keep the exact "file" from SonarQube.
- Keep the exact "line" from SonarQube.
- Keep the exact "severity" from SonarQube.
- Keep the exact "type" from SonarQube.
- Keep the exact "rule" from SonarQube.
- Keep the exact "message" from SonarQube.
- Add only "ai_explanation".
- Add only "suggested_fix".

IMPORTANT:

The number of issues in the output MUST match the number of SonarQube issues provided.

Never add extra issues.
"""


    try:

        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",

            messages=[
                {
                    "role": "system",
                    "content": (
                        "Return ONLY valid JSON. "
                        "No Markdown. "
                        "No code fences. "
                        "Every property name must use double quotes."
                    )
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            temperature=0,

            response_format={
                "type": "json_object"
            }
        )


        text = response.choices[0].message.content.strip()


        print("\n========== AI RESPONSE ==========")
        print(text)
        print("=================================\n")


        result = json.loads(text)


        return result


    except json.JSONDecodeError as error:

        print("\n========== JSON ERROR ==========")
        print(error)
        print("================================\n")

        raise


    except Exception as error:

        print("\n========== GROQ ERROR ==========")
        print(error)
        print("=================================\n")

        raise