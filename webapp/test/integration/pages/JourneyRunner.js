sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztypescriptdemo/test/integration/pages/PeopleMain"
], function (JourneyRunner, PeopleMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztypescriptdemo') + '/test/flp.html#app-preview',
        pages: {
			onThePeopleMain: PeopleMain
        },
        async: true
    });

    return runner;
});

