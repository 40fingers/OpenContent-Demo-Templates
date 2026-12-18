# Embedded Form with an Additional Data dropdown

This template builds on **11.01 Embedded Form**. The detail page has a front-end form ("Ask for a Quote"), and one of its fields is a dropdown. The dropdown's options are not hard-coded: they come from the module's **Additional Data** ("Products"), so an editor can change the list without touching the template.

![Embedded Form](template.png "Embedded Form")

**Important:** every extra property you add to the data in `onSubmit` in `template.js` (here: `Title`) must also be defined in `form-schema.json`, and set to `"hidden": true` in `form-options.json`. Open Content rejects properties that aren't in the form schema: `{"errors":["Data contains properties that are not allowed: Title"]}`

## How it works

1. `detail.hbs` registers the form scripts with `{{registereditform "form"}}` and renders an empty `<div class="contactform">`.
2. `template.js` calls `$('.contactform').openContentForm(...)`. This fetches `form-schema.json` and `form-options.json` from the server and renders them with Alpaca.
3. The `Product` field in `form-options.json` is a `select2` field with a `dataService`. When it renders, it posts to `OpenContentAPI/LookupData` with the `dataKey`, `valueField` and `textField`.
4. `LookupData` looks up the Additional Data entry named by `dataKey` in `manifest.json`, reads the stored items, and returns them as `{ value, text }` pairs. The dropdown shows those pairs.
5. On submit, the chosen `value` is sent with the rest of the form and shows up in the submission and notification email.
