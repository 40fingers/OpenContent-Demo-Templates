Embedded Form show Submissions: an embedded form on the detail page, with the submissions for that item loaded through the Open Content REST API (Rest/v2/Submissions) and shown below the form.

**Important**

- `"submissionsPublic": true` in manifest.json is mandatory, otherwise the API won't return the submissions.
- That makes ALL submissions of this module readable by anyone (including fields not shown, like email). Only use this template when all submitted data can be public.
- It's a nice quick option, but the approach of template 11.03 (Multiple-Data-Sources-Comments) is safer: submissions are loaded server side via the manifest model (RelatedField "itemId") and can be moderated (approved).

Example:

![Embedded Form show Submissions](template.png "Embedded Form show Submissions")
