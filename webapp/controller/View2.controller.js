sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("globalmodel.controller.View2", {

        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("view2").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            var sPath = decodeURIComponent(oEvent.getParameter("arguments").empPath);

            this.getView().bindElement({
                path: sPath,
                model: "empModel"
            });
        },

       // onBack: function () {
        /*    this.getOwnerComponent().getRouter().navTo("view1");
        }*/
    });
});