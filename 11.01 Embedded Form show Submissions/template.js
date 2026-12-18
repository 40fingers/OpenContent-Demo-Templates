/*
 * 11.01 Embedded Form show Submissions
 *
 * Loads the submissions for the current item through the Open Content REST API
 * (Rest/v2/Submissions) and shows them below the form.
 *
 * - "submissionsPublic": true in manifest.json is mandatory, otherwise the API won't return the submissions.
 * - That makes ALL submissions of this module readable by anyone (including fields not shown here, like email).
 *   Only use this template when all submitted data can be public.
 * - It's a nice quick option, but the approach of template 11.03 (Multiple-Data-Sources-Comments) is safer:
 *   submissions are loaded server side via the manifest model (RelatedField "itemId") and can be moderated (approved).
 */

$(document).ready(function () {
  initPage(document);
});

const initPage = function (element) {
  // moduleId / itemId / itemTitle are only set on the detail page (detail.hbs)
  if (typeof moduleId === 'undefined') return;

  var sf = $.ServicesFramework(moduleId);

var $submitButton = $('#submit-' + moduleId);
var $contactForm = $('.contactform');

var form = $contactForm.openContentForm({
    servicesFramework: sf,
    onSubmit: function (data) {
       data.Title = itemTitle;
       data.itemId = String(itemId);
    },
    onSubmited: function (data) {
        form.destroy();
if (data.errors && data.errors.length) {
            $contactForm.text(data.errors.join(", "));
        } else {
            $contactForm.text(data.message);
            loadFeedback(sf);
        }
        $submitButton.hide();
        //$modal.modal('hide');
    }
});
$submitButton.click(function () {
    form.submit(itemId);
});

loadFeedback(sf);
}

// Load the submissions through the REST API and show the ones for this item
const loadFeedback = function (sf) {
  var $list = $('#oc-feedback-' + moduleId);
  if (!$list.length) return;

  $.ajax({
    type: "GET",
    url: sf.getServiceRoot('OpenContent') + "Rest/v2/Submissions",
    data: { pageIndex: 0, pageSize: 500 },
    dataType: "json",
    beforeSend: sf.setModuleHeaders
  }).done(function (response) {
    // Take the first array in the response (the list of submissions)
    var items = [];
    if (Array.isArray(response)) {
      items = response;
    } else if (response) {
      for (var key in response) {
        if (Array.isArray(response[key])) {
          items = response[key];
          break;
        }
      }
    }

    // Keep only the submissions for this item
    items = items.filter(function (item) {
      return item && item.itemId !== undefined && String(item.itemId) === String(itemId);
    });

    $list.empty();
    if (!items.length) {
      $list.append($('<li class="oc-feedback-item oc-feedback-empty"></li>').text('No feedback yet.'));
      return;
    }

    items.forEach(function (item) {
      var $li = $('<li class="oc-feedback-item"></li>');
      $('<strong class="oc-feedback-name"></strong>').text(item.Name || '').appendTo($li);

      // Message as text (no posted HTML), newlines as <br>
      var $message = $('<div class="oc-feedback-message"></div>');
      String(item.Message || '').split(/\r?\n/).forEach(function (line, i) {
        if (i > 0) $message.append('<br>');
        $message.append(document.createTextNode(line));
      });
      $li.append($message);

      $list.append($li);
    });
  }).fail(function (xhr, result, status) {
    console.error('Could not load feedback: ' + status);
  });
}
