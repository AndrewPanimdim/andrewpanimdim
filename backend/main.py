
import json
from pathlib import Path
from html import escape

from fastapi import APIRouter, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse

DATA = json.loads((Path(__file__).parent / "me.json").read_text(encoding="utf-8"))

app = FastAPI(
    title="About Andrew Panimdim API",
    description="A tiny API that returns information about Andrew Panimdim.",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET", "HEAD", "OPTIONS"],
    allow_headers=["*"],
)

router = APIRouter(prefix="/api")


@router.get("")
@router.get("/")
def root():
    return {
        "message": "Hi! This is my About Me API.",
        "docs": "/api/docs",
        "routes": [
            "/api/me",
            "/api/cv",
            "/api/cv/view",
            "/api/skills",
            "/api/projects",
            "/api/projects/{id}",
            "/api/socials",
            "/api/facts",
        ],
    }


@router.get("/me")
def me():
    return DATA["profile"]


@router.get("/skills")
def skills(category: str | None = None, level: str | None = None):
    results = DATA["skills"]

    if category:
        results = [
            s for s in results
            if s["category"].lower() == category.lower()
        ]

    if level:
        results = [
            s for s in results
            if s["level"].lower() == level.lower()
        ]

    return results


@router.get("/projects")
def projects(tag: str | None = None):
    results = DATA["projects"]

    if tag:
        results = [
            p for p in results
            if tag.lower() in [t.lower() for t in p["tags"]]
        ]

    return results


@router.get("/projects/{project_id}")
def project(project_id: int):
    for p in DATA["projects"]:
        if p["id"] == project_id:
            return p

    raise HTTPException(
        status_code=404,
        detail=f"No project with id {project_id}"
    )


@router.get("/socials")
def socials():
    return DATA["socials"]


@router.get("/facts")
def facts():
    return DATA["facts"]


@router.get("/cv")
def cv():
    return DATA["cv"]


# =====================================================
# CURRICULUM VITAE HTML VIEW
# =====================================================

@router.get("/cv/view", response_class=HTMLResponse)
def cv_view():
    cv = DATA["cv"]

    # EDUCATION
    
    education = "".join(
    f"""
    <div class="item">
        <h3>{escape(info["school"])}</h3>
        <p>{escape(level.replace("-", " ").title())}</p>
        <span>{escape(info["time"])}</span>
        <ul>
            {"".join(
                f"<li>{escape(str(v))}</li>"
                for v in info.get("achievements", {}).values()
            )}
        </ul>
    </div>
    """
    for level, info in cv["education"].items()
    )



    # PROJECTS
    project_items = []

    for project in cv["projects"]:
        if not project.get("title"):
            continue

        used_skills = project.get("skills-used", [])

        if isinstance(used_skills, list):
            skill_content = "".join(
                f"<li>{escape(str(skill))}</li>"
                for skill in used_skills
            )

        elif isinstance(used_skills, dict):
            skill_content = f"<li>{escape(str(used_skills))}</li>"

        else:
            skill_content = ""

        link = ""

        if project.get("link"):
            link = (
                f'<a href="{escape(project["link"])}" '
                'target="_blank" rel="noopener noreferrer">'
                'View Project ↗</a>'
            )

        project_items.append(f"""
            <div class="item">
                <h3>{escape(project.get("title", ""))}</h3>
                <p>{escape(project.get("description", ""))}</p>
                <ul>{skill_content}</ul>
                {link}
            </div>
        """)

    projects_html = "".join(project_items)

    # CONTACT INFORMATION
    contact_html = f"""
        <p class="contact-address">{escape(cv["address"])}</p>
        <p class="contact-details">
            {escape(cv["socials"]["number"])}
            <span>•</span>
            {escape(cv["socials"]["email"])}
        </p>
    """

    # SOCIALS
    socials_html = "".join(
        f'<a href="{escape(url)}" target="_blank" '
        f'rel="noopener noreferrer">{escape(name.title())}</a>'
        for name, url in cv["socials"].items()
        if name in ("github", "linkedin", "instagram")
    )

    # SKILLS
    skills_html = ""

    for category, items in cv["skills"].items():
        if isinstance(items, list) and items:
            skills_html += f"""
                <div class="item">
                    <h3>{escape(category.replace("-", " ").title())}</h3>
                    <p>{escape(", ".join(map(str, items)))}</p>
                </div>
            """

    # HTML RESPONSE
    return f"""
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title>{escape(cv["me"])} | CV</title>

        <style>
            * {{
                box-sizing: border-box;
            }}

            body {{
                margin: 0;
                padding: 70px 20px;
                background: #f4f4f4;
                color: #222;
                font-family: Arial, sans-serif;
                line-height: 1.8;
            }}

            main {{
                max-width: 900px;
                margin: auto;
                padding: 60px;
                background: white;
                border-radius: 12px;
            }}

            /* HEADER */

            header {{
                margin-bottom: 55px;
            }}

            h1 {{
                font-size: 34px;
                margin-bottom: 18px;
                line-height: 1.3;
                color: #4169E1;
            }}

            .contact-address {{
                margin: 0;
                color: #555;
            }}

            .contact-details {{
                margin: 0 0 12px;
                color: #555;
            }}

            .contact-details span {{
                margin: 0 8px;
                color: #888;
            }}

            .socials {{
                margin-top: 8px;
                color: #555;
            }}

            /* SECTIONS */

            section {{
                margin-top: 55px;
            }}

            h2 {{
                margin-top: 0;
                margin-bottom: 30px;
                padding-bottom: 12px;
                border-bottom: 2px solid #222;
                font-size: 20px;
                text-transform: uppercase;
                color: #4169E1;
            }}

            /* CONTENT */

            h3 {{
                margin-bottom: 12px;
                font-size: 18px;
            }}

            p {{
                color: #555;
                margin-top: 8px;
                margin-bottom: 15px;
            }}

            .item {{
                margin: 0 0 40px;
            }}

            .item:last-child {{
                margin-bottom: 0;
            }}

            .item span {{
                display: inline-block;
                color: #888;
                font-size: 14px;
                margin: 5px 0 15px;
            }}

            /* LINKS */

            a {{
                display: inline-block;
                color: #2563eb;
                text-decoration: none;
                margin-right: 20px;
                margin-bottom: 10px;
            }}

            a:hover {{
                text-decoration: underline;
            }}

            /* LISTS */

            ul {{
                padding-left: 25px;
                margin-top: 15px;
                margin-bottom: 20px;
            }}

            li {{
                margin-bottom: 12px;
                padding-left: 5px;
            }}

            /* MOBILE */

            @media (max-width: 600px) {{
                body {{
                    padding: 15px;
                }}

                main {{
                    padding: 30px 22px;
                }}

                header {{
                    margin-bottom: 40px;
                }}

                section {{
                    margin-top: 45px;
                }}

                h1 {{
                    font-size: 28px;
                }}

                h2 {{
                    font-size: 18px;
                }}

                .item {{
                    margin-bottom: 32px;
                }}
            }}
        </style>
    </head>

    <body>
        <main>
            <header>
                <h1>{escape(cv["me"])}</h1>
                {contact_html}
                <div class="socials">{socials_html}</div>
            </header>

            <section>
                <h2>Summary</h2>
                <p>{escape(cv["summary"])}</p>
            </section>

            <section>
                <h2>Education</h2>
                {education}
            </section>

            <section>
                <h2>Projects & Experience</h2>
                {projects_html}
            </section>

            <section>
                <h2>Technical Skills</h2>
                {skills_html}
            </section>
        </main>
    </body>
    </html>
    """


app.include_router(router)
