sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("globalmodel.controller.View1", {

        onSelect: function (oEvent) {
            var oItem = oEvent.getSource();
            var oContext = oItem.getBindingContext("empModel");

            var sPath = oContext.getPath();

            this.getOwnerComponent().getRouter().navTo("view2", {
                empPath: encodeURIComponent(sPath)
            });
        },

        // 🔥 CORRECT SEARCH FUNCTION
        onSearch: function (oEvent) {

            var sQuery = oEvent.getParameter("newValue") || oEvent.getParameter("query");

            var oList = this.byId("empList");
            var oBinding = oList.getBinding("items");

            if (sQuery && sQuery.length > 0) {

                var oFilter = new sap.ui.model.Filter(
                    "name",
                    sap.ui.model.FilterOperator.Contains,
                    sQuery
                );

                oBinding.filter([oFilter]);

            } else {
                oBinding.filter([]);
            }
        }

    });
});