/*
 * 11.01 Embedded Form
 *
 * Shows a front-end form (form-schema.json / form-options.json) on the detail page
 * and submits it with openContentForm.
 *
 * - Every extra property you add to the data in onSubmit (here: Title) must also be defined
 *   in form-schema.json, and set to "hidden": true in form-options.json.
 *   Open Content rejects properties that aren't in the form schema:
 *   {"errors":["Data contains properties that are not allowed: Title"]}
 * - Want to show the submissions for an item? See 11.01 Embedded Form show Submissions (quick, but all
 *   submissions become public) or 11.03 Multiple-Data-Sources-Comments (server side, with moderation; safer).
 */

$(document).ready(function () {
  initPage(document);
});

const initPage = function (element) {
  var sf = $.ServicesFramework(moduleId);

var $submitButton = $('#submit-' + moduleId);
var $contactForm = $('.contactform');

var form = $contactForm.openContentForm({
    servicesFramework: sf,
    onSubmit: function (data) {
       data.Title = itemTitle;
    },
    onSubmited: function (data) {
        form.destroy();                    
if (data.errors && data.errors.length) {
            $contactForm.text(data.errors.join(", "));
        } else {
            $contactForm.text(data.message);
        }
        $submitButton.hide();
        //$modal.modal('hide');
    }
});
$submitButton.click(function () {
    form.submit(itemId);
});
}