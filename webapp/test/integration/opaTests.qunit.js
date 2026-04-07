/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["globalmodel/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
