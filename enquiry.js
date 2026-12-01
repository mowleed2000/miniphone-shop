(function () {
    'use strict';

    var SHOP_WHATSAPP = '447944668670';

    function fieldLabel(field) {
        if (field.labels && field.labels.length) return field.labels[0].textContent.trim().replace(/\s+/g, ' ');
        var parentLabel = field.closest('label');
        if (parentLabel) return parentLabel.textContent.trim().replace(/\s+/g, ' ');
        return (field.name || field.id || 'Details').replace(/[-_]+/g, ' ').replace(/\b\w/g, function (letter) { return letter.toUpperCase(); });
    }

    function handleEnquiry(event) {
        event.preventDefault();
        var form = event.currentTarget || event.target;
        var fields = Array.prototype.slice.call(form.elements).filter(function (field) {
            if (!field.name && !field.id) return false;
            if (field.disabled || ['button', 'submit', 'reset', 'hidden', 'file'].indexOf((field.type || '').toLowerCase()) !== -1) return false;
            if ((field.type === 'checkbox' || field.type === 'radio') && !field.checked) return false;
            return String(field.value || '').trim() !== '';
        });

        var serviceField = form.querySelector('[name="serviceType"], #serviceType');
        var serviceName = serviceField && serviceField.value ? serviceField.value.trim() : 'Website enquiry';
        var lines = ['Hello Mini Phone Shop, I would like to enquire.', 'Service: ' + serviceName];
        fields.forEach(function (field) {
            if (field === serviceField) return;
            var value = String(field.value || '').trim();
            if (field.type === 'checkbox') value = field.checked ? 'Yes' : value;
            if (value) lines.push(fieldLabel(field) + ': ' + value);
        });

        var url = 'https://wa.me/' + SHOP_WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n'));
        var whatsappWindow = window.open(url, '_blank');
        if (whatsappWindow) whatsappWindow.opener = null;

        var feedback = form.querySelector('.form-feedback, .form-success-msg');
        if (feedback) {
            feedback.style.display = 'block';
            feedback.style.color = '#166534';
            feedback.textContent = 'Your enquiry is ready in WhatsApp. Review it there and press Send.';
        }
    }

    window.handleEnquiry = handleEnquiry;
})();
