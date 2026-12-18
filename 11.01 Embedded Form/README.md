Embedded Form: a front-end form (form-schema.json / form-options.json) on the detail page, submitted with `openContentForm` in template.js.

**Important**

- Every extra property you add to the data in `onSubmit` (here: `Title`) must also be defined in `form-schema.json`, and set to `"hidden": true` in `form-options.json`. Open Content rejects properties that aren't in the form schema: `{"errors":["Data contains properties that are not allowed: Title"]}`
- Want to show the submissions for an item? See **11.01 Embedded Form show Submissions** (quick, but all submissions become public) or **11.03 Multiple-Data-Sources-Comments** (server side, with moderation; safer).

Example:

![Embedded Form](template.png "Embedded Form")
