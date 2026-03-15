## GenWeb.ai – Performance & Comparison Report

Use this file to record your **performance measurements** and **comparison** between:

- Your **custom GenWeb.ai agent**, and
- The **default Cursor / Claude model** (or baseline without customizations).

Fill it in after you run your tests.

---

### 1. Test Tasks

List the tasks you used to evaluate the agent. Example:

- Build a 3‑page portfolio website (home, projects, contact).
- Build a SaaS landing page with hero, features, pricing, and FAQ.
- Build an e‑commerce homepage with product grid and CTA.
- Fix a login/authentication bug in the existing flow.
- Add a new feature section to an existing landing page.

You can edit the list above to match your actual tests.

---

### 2. Quantitative Results

Fill in a table like this (edit, add, or remove rows as needed):

```markdown
| Task                                      | Model              | Success (Y/N) | Time (min) | Quality (1–5) | Notes                                       |
|-------------------------------------------|--------------------|--------------|-----------:|---------------|---------------------------------------------|
| 3‑page portfolio website                  | GenWeb.ai (custom) |              |           |               |                                             |
| 3‑page portfolio website                  | Default Cursor     |              |           |               |                                             |
| SaaS landing page                         | GenWeb.ai (custom) |              |           |               |                                             |
| SaaS landing page                         | Default Cursor     |              |           |               |                                             |
| E‑commerce homepage                       | GenWeb.ai (custom) |              |           |               |                                             |
| E‑commerce homepage                       | Default Cursor     |              |           |               |                                             |
| Fix auth bug                              | GenWeb.ai (custom) |              |           |               |                                             |
| Fix auth bug                              | Default Cursor     |              |           |               |                                             |
| Add feature section to existing landing   | GenWeb.ai (custom) |              |           |               |                                             |
| Add feature section to existing landing   | Default Cursor     |              |           |               |                                             |
```

You can also compute averages:

- Average time per task (custom vs default).
- Average quality score (custom vs default).
- Number of tasks completed without major manual fixes.

---

### 3. Qualitative Observations

Describe what you noticed while using both models.

Some prompts:

- **Task understanding**  
  Did the custom GenWeb.ai agent understand your project‑specific context better than the default model?

- **Code placement & structure**  
  Did it put code in the correct files (e.g., appropriate React components, hooks, Express routes, controllers)?

- **Consistency with existing code**  
  Did it follow the same patterns as the rest of the project (naming, Redux usage, auth flow, etc.)?

- **Error rate**  
  Which model produced more runtime or logical errors?

Write your observations here:

> - …
> - …
> - …

---

### 4. Summary of Improvements

Summarize, in a few sentences, **how your custom agent improves over the default model**.

You can use this template and adjust based on your results:

> Across X tasks, the custom GenWeb.ai agent completed more tasks successfully and required less manual editing than the default Cursor / Claude model.  
> It understood the project’s React + Node structure, followed our existing patterns, and produced outputs that were easier to integrate.  
> Overall, this led to faster development time (about A–B% improvement) and higher quality scores on average.

You can copy this summary (or a shorter version) into your main submission form if needed.

