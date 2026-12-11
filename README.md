# Engineering portfolio

The source for [maazbin.github.io/portfolio](https://maazbin.github.io/portfolio/), the public portfolio of Maaz Bin Mustaqeem.

I build AI systems and Python backends, and take ownership of the architecture around them: state, tool execution, security boundaries, asynchronous workflows, evaluation, and deployment.

## Recently built

- **[Creator Runbook](https://github.com/maazbin/creator-runbook#browse-the-content-library)** takes a coding agent from a sourced brief to a finished film and platform-specific releases. The portfolio features a frame from its Last Train animation and links to the local studio walkthrough. The project incorporates the earlier [Filmcraft](https://github.com/maazbin/filmcraft-skill) scripting and directing workflow.
- **[Kancha PM](https://github.com/maazbin/kancha-pm)** connects a developer’s Jira issues, GitHub reviews and handoffs in a local project desk.
- **[JobPilot](https://github.com/maazbin/jobpilot)** gives coding agents browser tools, persistent application history and records of failed steps.

## What this site shows

- **[Xyova](https://xyova.com/):** Evidence-backed lesson evaluation from recorded teaching, using quoted and timestamped findings with statistical review.
- **[Mishkat VLE](https://mishkatvle.com/):** A multi-tenant education platform with role-aware portals, AI learning features, live teaching, and gamification.
- **[Cerebra](https://jambits.io/cerebra/):** Past multimodal document intelligence project with agent workflows and human review; the original app is retired and the page is an archived demo.
- **Client work:** An AI legal MVP delivered through Upwork, with a publicly visible client review.

The site connects client needs to relevant evidence: workflow automation, AI product engineering and custom agent skills. It includes a visible client delivery example, a dedicated Runbook ecosystem section, content channels, workshop enquiries and a structured project enquiry email. Studio and Brand Runbook are explicitly described as prototypes.

- [Runbook Studio](https://github.com/maazbin/runbook-studio): research, launch and growth skills with a bilingual example.
- [Brand Runbook](https://github.com/maazbin/brand-runbook): reusable brand contract and editable concept assets.

## How it works

A static site deployed from this repository through **GitHub Pages**.

- `index.html`: content, semantics, search and social-sharing metadata.
- `styles.css`: responsive styling and typography.
- `motion.js`: scroll-linked project transitions, with static layouts for reduced motion and short screens.
- `images/`: real product captures and social-sharing artwork.
- `.github/workflows/visual-qa.yml`: desktop, tablet, and mobile layout checks.
- `.github/workflows/capture-site-previews.yml`: captures current product-site images.

There is no JavaScript framework or package install needed to serve the site.

### Local preview

```bash
python -m http.server 4173
```

Open [localhost:4173](http://localhost:4173).

### Deployment

Commits to `main` trigger GitHub Pages. Verify the deployment and visual QA checks in the [Actions tab](https://github.com/maazbin/portfolio/actions).

## Contact

[Portfolio](https://maazbin.github.io/portfolio/) · [GitHub](https://github.com/maazbin) · [LinkedIn](https://www.linkedin.com/in/maaz-bin-mustaqeem-34990b194/) · [Upwork](https://www.upwork.com/freelancers/~01d356fcc8c8e07e51) · [Email](mailto:maaz.mstqm@gmail.com)

## Editorial design system

`design.css` defines the shared neutral palette, typography, destination cards and responsive layouts. The homepage routes visitors to automation, products, skills, creative, learning, about and contact pages. The site remains static and requires no build step.

## Recognition

Led end-to-end engineering of [Xyova](https://xyova.com/), winner of Best AI Product in Education, Global AI Impact Awards 2026 (Pakistan Edition). Product/team award.
