(function () {
    'use strict';

    var genericHandler = window.handleEnquiry;
    window.handleEnquiry = function (event) {
        var form = event.currentTarget || event.target;
        var family = form && form.querySelector('#deviceFamily');
        var service = form && form.querySelector('#serviceType');
        if (family && !service) {
            service = document.createElement('input');
            service.type = 'hidden';
            service.id = 'serviceType';
            service.value = family.value + ' repair enquiry';
            form.appendChild(service);
        }
        if (typeof genericHandler === 'function') genericHandler(event);
    };
})();
