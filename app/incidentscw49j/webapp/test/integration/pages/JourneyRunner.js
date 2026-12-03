sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ns/incidentscw49j/test/integration/pages/IncidentsList.gen",
	"ns/incidentscw49j/test/integration/pages/IncidentsObjectPage.gen"
], function (JourneyRunner, IncidentsListGenerated, IncidentsObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ns/incidentscw49j') + '/test/flpSandbox.html#nsincidentscw49j-tile',
        pages: {
			onTheIncidentsListGenerated: IncidentsListGenerated,
			onTheIncidentsObjectPageGenerated: IncidentsObjectPageGenerated
        },
        async: true
    });

    return runner;
});

